import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ChevronLeft, CheckCircle2 } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://picsum.photos/seed/forgot/1920/1080)' }}>
      <div className="w-full max-w-md p-8 bg-white dark:bg-[#14141A] rounded-2xl shadow-2xl border border-black/5 dark:border-white/5">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-accent mb-8 transition-colors">
          <ChevronLeft size={16} />
          Back to Sign In
        </Link>

        {isSubmitted ? (
          <div className="text-center py-4">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
              <CheckCircle2 size={40} />
            </div>
            <h1 className="text-2xl font-bold mb-4">Check your email</h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              We've sent password reset instructions to <span className="font-bold text-black dark:text-white">{email}</span>.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-xl transition-all"
            >
              Resend Email
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2 uppercase tracking-tighter">Reset Password</h1>
              <p className="text-gray-500">Enter your email and we'll send you instructions to reset your password.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-500">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#1C1C24] border border-black/5 dark:border-white/5 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-xl transition-all transform active:scale-95 disabled:opacity-50"
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Mail } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://picsum.photos/seed/forgot/1920/1080)' }}>
      <div className="w-full max-w-md p-8 bg-white dark:bg-[#14141A] rounded-2xl shadow-2xl border border-black/5 dark:border-white/5">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-accent mb-8 transition-colors">
          <ChevronLeft size={16} />
          Back to Sign In
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
          <p className="text-gray-500">Enter your email and we'll send you a link to reset your password.</p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
              <Mail size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Check your email</h3>
            <p className="text-gray-500 mb-8">We've sent a password reset link to <span className="text-white font-bold">{email}</span></p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-accent font-bold hover:underline"
            >
              Didn't receive the email? Try again
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-gray-500">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1C1C24] border border-black/5 dark:border-white/5 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all"
                placeholder="name@example.com"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-xl transition-all transform active:scale-95"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

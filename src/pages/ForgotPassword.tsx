import { Link } from 'react-router-dom';
import { Mail, ChevronLeft, Film } from 'lucide-react';

export const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0F] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Link to="/" className="flex items-center gap-2 text-accent font-bold text-2xl mb-8 justify-center">
          <Film size={32} />
          <span>LUMINA</span>
        </Link>

        <div className="bg-white dark:bg-[#14141A] p-8 rounded-2xl shadow-2xl border border-black/5 dark:border-white/5">
          <h1 className="text-2xl font-bold mb-2">Forgot Password?</h1>
          <p className="text-gray-500 text-sm mb-8">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <button className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-3 rounded-xl transition-all transform active:scale-95">
              Send Reset Link
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5">
            <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-accent transition-colors">
              <ChevronLeft size={16} />
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

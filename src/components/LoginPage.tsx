import { useState, type FormEvent } from 'react';

type LoginPageProps = {
  onLogin: () => void;
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }

    if (!email.includes('@') || password.length < 6) {
      setError('Use a valid email and a password with at least 6 characters.');
      return;
    }

    setError('');
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-950 px-4 py-10 text-zinc-100">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <div className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-200">
              Apex Finance
            </div>
            <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">
              Welcome back to your finance workspace
            </h1>
            <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
              Sign in to track income, expenses, budgets, savings goals, and investments in one place.
            </p>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-zinc-800/80 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-white/10 bg-zinc-800/80 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              {error ? (
                <p className="text-sm text-rose-400">{error}</p>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Sign in
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-800/50 p-4 text-sm text-zinc-400">
              <p className="font-medium text-zinc-300">Demo access</p>
              <p className="mt-1">Email: demo@apex.com</p>
              <p>Password: password123</p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-gradient-to-br from-indigo-600/20 via-violet-600/10 to-fuchsia-500/10 p-8 sm:p-10 lg:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-200">
                Why users love it
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-white">
                A calm, premium view of your money
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                <li>• Track every income and expense in one polished dashboard</li>
                <li>• Stay ahead with custom budget and savings alerts</li>
                <li>• Review net worth and analytics without the clutter</li>
              </ul>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-950/50 p-5 text-sm text-zinc-300">
              <p className="font-medium text-white">Secure and simple</p>
              <p className="mt-2 leading-6 text-zinc-400">
                This demo login is local-only and lets you explore the experience instantly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

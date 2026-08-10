'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@components/ui/button';
import { FormCard } from '@components/ui/form-card';
import { FormField } from '@components/ui/form-field';
import { AuthBackground } from '@components/ui/auth-background';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!email) nextErrors.email = 'Email is required.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.';
    if (!password) nextErrors.password = 'Password is required.';
    if (password && password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    if (confirmPassword !== password) nextErrors.confirmPassword = 'Passwords do not match.';

    setErrors(nextErrors);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AuthBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <FormCard title="Sign Up" description="Create your account and launch premium AI content workflows.">
            <form onSubmit={handleSubmit} className="space-y-6">
              <FormField
                label="Email"
                id="signup-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={errors.email}
                placeholder="you@example.com"
              />
              <FormField
                label="Password"
                id="signup-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={errors.password}
                placeholder="Create a strong password"
              />
              <FormField
                label="Confirm Password"
                id="signup-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                error={errors.confirmPassword}
                placeholder="Repeat your password"
              />
              <Button type="submit" className="w-full">Create account</Button>
            </form>
          </FormCard>
        </motion.div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@components/ui/button';
import { FormCard } from '@components/ui/form-card';
import { FormField } from '@components/ui/form-field';
import { AuthBackground } from '@components/ui/auth-background';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email) {
      setError('Email is required.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }

    setSubmitted(true);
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
          <FormCard title="Forgot Password" description="Enter your email and we’ll send a verification link.">
            {submitted ? (
              <div className="rounded-3xl border border-white/10 bg-[#091026]/90 p-6 text-sm text-secondary-foreground">
                A password reset link has been sent to your email if it exists in our system.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField
                  label="Email"
                  id="forgot-password-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={error}
                  placeholder="you@example.com"
                />
                <Button type="submit" className="w-full">Send reset link</Button>
              </form>
            )}
          </FormCard>
        </motion.div>
      </div>
    </div>
  );
}

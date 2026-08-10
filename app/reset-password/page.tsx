'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@components/ui/button';
import { FormCard } from '@components/ui/form-card';
import { FormField } from '@components/ui/form-field';
import { AuthBackground } from '@components/ui/auth-background';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!password) nextErrors.password = 'Password is required.';
    if (password && password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    if (confirmPassword !== password) nextErrors.confirmPassword = 'Passwords do not match.';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setResetSuccess(true);
    }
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
          <FormCard title="Reset Password" description="Choose a new password for your account.">
            {resetSuccess ? (
              <div className="rounded-3xl border border-white/10 bg-[#091026]/90 p-6 text-sm text-secondary-foreground">
                Your password has been reset successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField
                  label="New Password"
                  id="reset-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={errors.password}
                  placeholder="Enter new password"
                />
                <FormField
                  label="Confirm password"
                  id="reset-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  error={errors.confirmPassword}
                  placeholder="Repeat new password"
                />
                <Button type="submit" className="w-full">Save new password</Button>
              </form>
            )}
          </FormCard>
        </motion.div>
      </div>
    </div>
  );
}

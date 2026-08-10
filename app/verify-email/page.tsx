'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@components/ui/button';
import { FormCard } from '@components/ui/form-card';
import { AuthBackground } from '@components/ui/auth-background';

export default function VerifyEmailPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!code) {
      setError('Verification code is required.');
      return;
    }

    if (code.length < 6) {
      setError('Code must be at least 6 characters.');
      return;
    }

    setVerified(true);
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
          <FormCard title="Verify Email" description="Enter the code sent to your email address.">
            {verified ? (
              <div className="rounded-3xl border border-white/10 bg-[#091026]/90 p-6 text-sm text-secondary-foreground">
                Your email has been verified successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <label className="block text-sm text-white/80">
                  <span className="mb-2 block text-sm font-medium text-white">Verification code</span>
                  <input
                    type="text"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-[#0c1327] px-4 py-3 text-sm text-white placeholder:text-muted-foreground transition duration-200 ease-smooth focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="XXXXXX"
                  />
                  {error ? <p className="mt-2 text-sm text-red-300">{error}</p> : null}
                </label>
                <Button type="submit" className="w-full">Verify email</Button>
              </form>
            )}
          </FormCard>
        </motion.div>
      </div>
    </div>
  );
}

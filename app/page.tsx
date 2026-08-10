import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';

const features = [
  { title: 'Instant prompts', description: 'Generate polished scripts, thumbnails, captions, and video ideas in seconds.', icon: Sparkles },
  { title: 'Workflow clarity', description: 'Keep content flows aligned with clean organization and fast previews.', icon: Zap },
  { title: 'Enterprise-ready', description: 'Secure collaboration with intentional spaces for rich content work.', icon: ShieldCheck }
];

const benefits = [
  'Write thousands of words with guided AI support.',
  'Turn ideas into on-brand videos and thumbnails instantly.',
  'Scale marketing pipelines with beautiful reusable assets.'
];

const pricingPlans = [
  { name: 'Starter', price: '$29', subtitle: 'Perfect for solo creators.', features: ['Unlimited prompts', 'AI copy suggestions', '10 templates'] },
  { name: 'Scale', price: '$79', subtitle: 'For growing teams.', features: ['Collaboration workflows', 'Priority support', 'AI review tools'] },
  { name: 'Enterprise', price: 'Custom', subtitle: 'Tailored for large studios.', features: ['Dedicated onboarding', 'Security controls', 'Custom API access'] }
];

const faqs = [
  { question: 'How fast are the AI workflows?', answer: 'Sub-second prompt generation and instant asset previews keep your team moving without friction.' },
  { question: 'Can I use my brand voice?', answer: 'Yes. AI Content Studio supports custom brand tones and reusable prompt templates.' },
  { question: 'Does the platform support collaboration?', answer: 'It is designed for teams with shared spaces, comments, and streamlined publishing workflows.' }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#6d5ef5]/15 blur-[110px]" />
        <div className="absolute right-10 top-16 h-56 w-56 rounded-full bg-[#8b5cf6]/10 blur-[100px]" />
        <div className="absolute left-10 top-1/4 h-24 w-24 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.06),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.08),_transparent_18%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
      </div>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-white/10 bg-card/80 px-6 py-4 shadow-soft backdrop-blur-xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-white">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15 text-primary">AI</div>
            AI Content Studio
          </div>
          <div className="hidden items-center gap-8 text-sm text-secondary-foreground md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#works" className="transition hover:text-white">How It Works</a>
            <a href="#benefits" className="transition hover:text-white">Benefits</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex">Login</Button>
            <Button variant="primary">Get Started</Button>
          </div>
        </nav>

        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-secondary-foreground">Premium AI content studio</span>
              <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                One Prompt. Unlimited Content.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Generate scripts, videos, thumbnails and captions using AI. Craft every asset with premium motion, modern spacing, and studio-grade polish.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button variant="primary" className="inline-flex items-center gap-2 shadow-[0_30px_80px_rgba(109,94,245,0.16)]">
                Start creating
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" className="border-white/10 text-white/80 hover:text-white">See demo</Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-semibold text-white">500K+</p>
                <p className="mt-2 text-sm text-secondary-foreground">Assets generated</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-semibold text-white">24/7</p>
                <p className="mt-2 text-sm text-secondary-foreground">Creative coverage</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-semibold text-white">98%</p>
                <p className="mt-2 text-sm text-secondary-foreground">Workflow efficiency</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#091026]/80 p-6 shadow-soft backdrop-blur-2xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(109,94,245,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),_transparent_25%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-4 rounded-[2rem] bg-[#0d1530]/80 p-4">
                <div className="h-14 w-14 rounded-3xl bg-primary/15" />
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">Creative suite</p>
                  <p className="text-lg font-semibold text-white">AI-powered campaign hub</p>
                </div>
              </div>
              <div className="grid gap-4">
                <Card className="p-6 bg-[#0f1833]/90 border border-white/10 shadow-soft">
                  <p className="text-sm text-secondary-foreground">Create a new prompt and generate assets with consistent brand voice.</p>
                </Card>
                <Card className="p-6 bg-[#0f1833]/90 border border-white/10 shadow-soft">
                  <p className="text-sm text-secondary-foreground">Review AI drafts, select top ideas, and export polished content instantly.</p>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">Features</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Everything you need to build, refine, and launch content at scale.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] border border-white/10 bg-[#091026]/90 p-8 shadow-glass"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/5 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="works" className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">How It Works</p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">From prompt to polished asset in three easy steps.</h2>
            <div className="space-y-4 text-sm leading-7 text-secondary-foreground">
              <p>1. Tell the system your content goal. Provide a prompt, brand notes, or campaign idea.</p>
              <p>2. Refine AI suggestions with a single click. Keep tone, structure, and visuals aligned.</p>
              <p>3. Export scripts, videos, thumbnails, and captions instantly.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[3rem] border border-white/10 bg-[#091026]/90 p-8 shadow-soft"
          >
            <div className="space-y-6">
              <div className="rounded-[2rem] bg-[#0d1530]/90 p-6">
                <p className="text-sm text-secondary-foreground">Prompt input</p>
                <div className="mt-4 rounded-3xl border border-white/10 bg-[#07101f] p-5 text-white">Write your prompt, then hit Generate.</div>
              </div>
              <div className="rounded-[2rem] bg-[#0d1530]/90 p-6">
                <p className="text-sm text-secondary-foreground">AI preview</p>
                <div className="mt-4 rounded-3xl border border-white/10 bg-[#07101f] p-5 text-white">See live script and caption drafts before you publish.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="benefits" className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">Benefits</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Designed to accelerate your content engine.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] border border-white/10 bg-[#091026]/90 p-7 shadow-soft"
            >
              <p className="text-base font-semibold text-white">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="pricing" className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">Pricing</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Choose a plan that fits how your team builds.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[32px] border border-white/10 bg-[#091026]/90 p-8 shadow-soft"
            >
              <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">{plan.name}</p>
                <p className="mt-4 text-4xl font-semibold text-white">{plan.price}</p>
                <p className="mt-2 text-sm text-secondary-foreground">{plan.subtitle}</p>
              </div>
              <div className="space-y-3 text-sm text-secondary-foreground">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Button variant={plan.name === 'Scale' ? 'primary' : 'secondary'} className="mt-8 w-full">{plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free'}</Button>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="faq" className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-secondary-foreground">FAQ</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Common questions from founders and creators.</h2>
        </div>
        <div className="grid gap-4">
          {faqs.map((item) => (
            <motion.div
              key={item.question}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] border border-white/10 bg-[#091026]/90 p-6 shadow-soft"
            >
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-secondary-foreground">{item.answer}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#040714]/95 px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary-foreground">AI Content Studio</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">A premium workspace for modern teams who want faster content output and better storytelling.</p>
          </div>
          <div className="space-y-2 text-sm text-secondary-foreground">
            <p>© 2026 AI Content Studio</p>
            <p>Built for creators, teams, and studios.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

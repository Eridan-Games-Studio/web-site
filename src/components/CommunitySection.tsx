import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';

const KIT_API_URL = 'https://app.kit.com/forms/8653748/subscriptions';
const KIT_FORM_ID = '8653748';
const KIT_UID = '55ed862996';
const RATE_LIMIT_MS = 5000;

const socialLinks = [
  { name: 'Discord', href: 'https://discord.gg/Xtf2ehPPt4', color: 'hover:bg-[#5865F2]' },
  { name: 'YouTube', href: 'https://www.youtube.com/@EridanGamesStudio', color: 'hover:bg-[#FF0000]' },
];

export const CommunitySection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmitRef = useRef(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || trimmed.length > 254) {
      toast.error('Please enter a valid email address.');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < RATE_LIMIT_MS) {
      toast.error('Please wait a few seconds before submitting again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('email_address', trimmed);
      formData.append('form_id', KIT_FORM_ID);
      formData.append('uid', KIT_UID);

      const response = await fetch(KIT_API_URL, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      lastSubmitRef.current = Date.now();
      setEmail('');
      toast.success('Success! Check your email to confirm your subscription.');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="community" className="relative py-16 px-6 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Newsletter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="font-fantasy text-4xl sm:text-5xl font-semibold leading-tight">
              <span className="text-cosmic-gradient">JOIN THE </span>
              <br />
              <span className="text-cosmic-gradient">COMMUNITY</span>
            </h2>

            <p className="text-muted-foreground text-sm max-w-sm">
              Join our community and get the major announcements from Eridan Games straight in your inbox.
            </p>

            <form onSubmit={handleSubmit} className="flex max-w-sm">
              <Input
                type="email"
                placeholder="Email address…"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                name="email"
                disabled={isSubmitting}
                className="flex-1 bg-background/50 border-border/50 rounded-r-none focus:border-primary"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label="Subscribe to newsletter"
                className="px-4 bg-foreground text-background hover:bg-primary hover:text-primary-foreground disabled:opacity-60 disabled:cursor-not-allowed transition-colors rounded-r-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </form>
          </motion.div>

          {/* Right side - Social Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-3"
          >
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${social.name}`}
                className={`group flex items-center justify-center aspect-[2/1] bg-card/50 border border-border/30 rounded-lg transition-all duration-300 ${social.color} hover:border-transparent hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
              >
                <span className="font-fantasy text-xl sm:text-2xl font-bold text-white group-hover:scale-110 transition-transform tracking-wider">
                  {social.name}
                </span>
              </a>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Users, BookOpenText, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Particles } from '@/components/ui/particles';
import { Spotlight } from '@/components/ui/spotlight';
import { useTheme } from 'next-themes';
import { Bricolage_Grotesque } from 'next/font/google';
import { cn } from '@/lib/utils';

const brico = Bricolage_Grotesque({ subsets: ['latin'] });

const users = [
  { imgUrl: 'https://i.postimg.cc/x8zTwft2/teacher1.webp' },
  { imgUrl: 'https://i.postimg.cc/7LN9TDzr/teacher2.webp' },
  { imgUrl: 'https://i.postimg.cc/YqLSHvKT/teacher3.webp' },
];

export default function ContactAdmission() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const [color, setColor] = useState('#ffffff');

  useEffect(() => {
    setColor(resolvedTheme === 'dark' ? '#ffffff' : '#e60a64');
  }, [resolvedTheme]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
    } catch (err) {
      setError('कुछ त्रुटि हुई, कृपया पुनः प्रयास करें।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden xl:h-screen">
      <Spotlight />
      <Particles className="absolute inset-0 z-0" quantity={100} ease={80} refresh color={color} />

      <div className="relative z-[100] mx-auto max-w-2xl px-4 py-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-primary/10 from-primary/15 to-primary/5 mb-6 inline-flex items-center gap-2 rounded-full border bg-gradient-to-r px-4 py-2 backdrop-blur-sm"
        >
          <img src="https://i.postimg.cc/vHnf0qZF/logo.webp" alt="logo" className="h-6 w-6" />
          <span className="text-sm font-medium">आराध्या हाई स्कूल, राजगढ़</span>
          <ArrowRight className="h-4 w-4" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className={cn(
            'from-foreground via-foreground/80 to-foreground/40 mb-4 bg-gradient-to-b bg-clip-text text-4xl font-bold text-transparent sm:text-6xl',
            brico.className
          )}
        >
          प्रवेश हेतु संपर्क करें
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-muted-foreground mt-2 mb-10 sm:text-lg"
        >
          LKG से 10वीं तक के लिए प्रवेश प्रारंभ! अनुभवी शिक्षकों, स्मार्ट क्लास, खेलकूद और पुस्तकालय जैसी
          सुविधाएं उपलब्ध हैं।
        </motion.p>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12 grid grid-cols-2 gap-6 sm:grid-cols-3"
        >
          {([
            { title: '20+ वर्षों का अनुभव', subtitle: 'अनुभवी शिक्षक', Icon: Users },
            { title: 'स्मार्ट क्लासेस', subtitle: 'तकनीकी शिक्षा', Icon: BookOpenText },
            { title: 'संपर्क करें', subtitle: 'मो. 6268XXXXXX', Icon: Phone },
          ] as const).map(({ title, subtitle, Icon }, i) => (
            <div
              key={i}
              className={cn(
                'border-primary/10 flex flex-col items-center justify-center rounded-xl border bg-white/5 p-4 backdrop-blur-md',
                resolvedTheme === 'dark' ? 'glass' : 'glass2'
              )}
            >
              <Icon className="text-primary mb-2 h-5 w-5" />
              <span className="text-center text-lg font-semibold">{title}</span>
              <span className="text-muted-foreground text-xs">{subtitle}</span>
            </div>
          ))}
        </motion.div>
        {/* </motion.div> */}

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          onSubmit={handleSubmit}
          className="mx-auto flex flex-col gap-4 sm:flex-row"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <>
                <div className="relative flex-1">
                  <motion.input
                    key="email-input"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    type="email"
                    placeholder="अपना ईमेल दर्ज करें"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-primary/20 text-foreground placeholder:text-muted-foreground/70 w-full rounded-xl border bg-white/5 px-6 py-4 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-destructive mt-2 text-sm"
                    >
                      {error}
                    </motion.p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-b from-rose-500 to-rose-700 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg active:scale-95 disabled:opacity-50"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? 'भेजा जा रहा है...' : 'भेजें'}
                    <Sparkles className="h-4 w-4" />
                  </span>
                </button>
              </>
            ) : (
              <motion.div
                key="thank-you-message"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
                className="border border-primary/30 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 px-6 py-4 rounded-xl"
              >
                <span className="flex items-center justify-center gap-2 text-primary">
                  धन्यवाद! हम शीघ्र ही आपसे संपर्क करेंगे। <Sparkles className="h-4 w-4 animate-pulse" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Faculty Avatars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-10 flex items-center justify-center gap-1"
        >
          <div className="flex -space-x-3">
            {users.map((user, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: -10 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1 + i * 0.2 }}
                className="border-background size-10 rounded-full border-2 bg-gradient-to-r from-primary to-rose-500 p-[2px]"
              >
                <div className="overflow-hidden rounded-full">
                  <img
                    src={user.imgUrl}
                    alt="Teacher"
                    className="rounded-full hover:scale-110 hover:rotate-6 transition-all duration-300"
                    width={40}
                    height={40}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="text-muted-foreground ml-2"
          >
            <span className="text-primary font-semibold">हमारे शिक्षक</span> हमेशा मार्गदर्शन के लिए तैयार हैं 👩‍🏫
          </motion.span>
        </motion.div>
      </div>
    </main>
  );
}

'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Marquee } from '../ui/marquee';

export function Highlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'bg-blue-500/10 p-1 py-0.5 font-bold text-blue-500',
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface TestimonialCardProps {
  name: string;
  role: string;
  img?: string;
  description: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export function TestimonialCard({
  description,
  name,
  img,
  role,
  className,
  ...props
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'mb-4 flex w-full max-w-full cursor-pointer break-inside-avoid flex-col items-center justify-between gap-6 rounded-xl p-4',
        'border-border bg-card/50 border shadow-sm',
        'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
      {...props}
    >
      <div className="text-muted-foreground text-sm font-normal select-none">
        {description}
        <div className="flex flex-row py-1">
          <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
          <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
          <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
          <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
          <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
        </div>
      </div>

      <div className="flex w-full items-center justify-start gap-5 select-none">
        <img
          width={40}
          height={40}
          src={img || ''}
          alt={name}
          className="w-10 h-10 rounded-full ring-1 ring-blue-500/20 ring-offset-2 object-cover"
        />
        <div>
          <p className="text-foreground font-medium">{name}</p>
          <p className="text-muted-foreground text-xs font-normal">{role}</p>
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Parent | भोपाल',
    img: 'https://randomuser.me/api/portraits/men/21.jpg',
    description: (
      <p>
        My child’s growth is amazing! <Highlight>School environment is safe & supportive</Highlight>. यहाँ टीचर्स बच्चों को समझते हैं, सिर्फ पढ़ाते नहीं।
      </p>
    ),
  },
  {
    name: 'Priya Singh',
    role: 'Class 9th Student',
    img: 'https://randomuser.me/api/portraits/women/34.jpg',
    description: (
      <p>
        Smart classes make learning fun! <Highlight>Science lab is my favorite part</Highlight>. यहाँ पढ़ाई के साथ-साथ games भी होते हैं!
      </p>
    ),
  },
  {
    name: 'Rohit Verma',
    role: 'Alumni | Batch 2021',
    img: 'https://randomuser.me/api/portraits/men/36.jpg',
    description: (
      <p>
        Best foundation for my career. <Highlight>The discipline and values I learnt here still guide me today.</Highlight> Proud to be an Aaradhya alumni!
      </p>
    ),
  },
  {
    name: 'Neha Joshi',
    role: 'Teacher | Hindi Dept.',
    img: 'https://randomuser.me/api/portraits/women/41.jpg',
    description: (
      <p>
        मुझे गर्व है इस विद्यालय का हिस्सा बनने पर। <Highlight>यहाँ विद्यार्थियों की सम्पूर्ण विकास पर ध्यान दिया जाता है</Highlight>, सिर्फ अंकों पर नहीं।
      </p>
    ),
  },
  // Duplicates can be removed or intentionally repeated
  {
    name: 'Aarav Mehta',
    role: 'Parent | भोपाल',
    img: 'https://randomuser.me/api/portraits/men/21.jpg',
    description: (
      <p>
        My child’s growth is amazing! <Highlight>School environment is safe & supportive</Highlight>. यहाँ टीचर्स बच्चों को समझते हैं, सिर्फ पढ़ाते नहीं।
      </p>
    ),
  },
  {
    name: 'Priya Singh',
    role: 'Class 9th Student',
    img: 'https://randomuser.me/api/portraits/women/34.jpg',
    description: (
      <p>
        Smart classes make learning fun! <Highlight>Science lab is my favorite part</Highlight>. यहाँ पढ़ाई के साथ-साथ games भी होते हैं!
      </p>
    ),
  },
  {
    name: 'Rohit Verma',
    role: 'Alumni | Batch 2021',
    img: 'https://randomuser.me/api/portraits/men/36.jpg',
    description: (
      <p>
        Best foundation for my career. <Highlight>The discipline and values I learnt here still guide me today.</Highlight> Proud to be an Aaradhya alumni!
      </p>
    ),
  },
  {
    name: 'Neha Joshi',
    role: 'Teacher | Hindi Dept.',
    img: 'https://randomuser.me/api/portraits/women/41.jpg',
    description: (
      <p>
        मुझे गर्व है इस विद्यालय का हिस्सा बनने पर। <Highlight>यहाँ विद्यार्थियों की सम्पूर्ण विकास पर ध्यान दिया जाता है</Highlight>, सिर्फ अंकों पर नहीं।
      </p>
    ),
  },
];

export default function Testimonials() {
  return (
    <section
      aria-label="Testimonials"
      className="relative max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 -left-20 z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="absolute -right-20 bottom-20 z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-foreground mb-4 text-center text-4xl leading-[1.2] font-bold tracking-tighter md:text-5xl">
          Real Feedback, Real Families 🧑‍🎓
        </h2>
        <h3 className="text-muted-foreground mx-auto mb-8 max-w-lg text-center text-lg font-medium tracking-tight text-balance">
          जानिए हमारे स्कूल के बारे में क्या कहते हैं{' '}
          <span className="bg-gradient-to-r from-blue-500 to-sky-500 bg-clip-text text-transparent">
            parents, students & teachers
          </span>
        </h3>
      </motion.div>

      <div className="relative mt-6 overflow-hidden h-100 ">
        <div className="relative mt-6 overflow-hidden h-[500px]">
          {/* Gradient blur at the top */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/80 via-white/50 to-transparent z-10" />

          {/* Gradient blur at the bottom */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/80 via-white/50 to-transparent z-10" />

          {/* Optional: Add Buttons */}
          <div className="absolute top-2 right-4 z-20 flex gap-2">
            <button className="bg-white text-black rounded px-3 py-1 shadow-md hover:bg-gray-100">↑</button>
            <button className="bg-white text-black rounded px-3 py-1 shadow-md hover:bg-gray-100">↓</button>
          </div>

          {/* Main scrolling content */}
          <div className="flex flex-wrap gap-6">
            {Array(Math.ceil(testimonials.length / 2))
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="flex-1 min-w-[260px] max-w-[320px] flex flex-col"
                >
                  <Marquee
                    vertical
                    className={cn('h-full', {
                      '[--duration:50s]': i === 1,
                      '[--duration:35s]': i === 2,
                      '[--duration:65s]': i === 3,
                    })}
                  >
                    {testimonials.slice(i * 2, (i + 1) * 2).map((card, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: Math.random() * 0.5,
                          duration: 1,
                        }}
                      >
                        <TestimonialCard {...card} />
                      </motion.div>
                    ))}
                  </Marquee>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

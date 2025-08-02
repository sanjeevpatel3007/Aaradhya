// app/about/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Info, Users, BookOpen, Award, MapPin, PhoneCall, School, Target, Clock
} from 'lucide-react';

const STAT_ANIMATION_DURATION = 2000;
const thresholdScroll = { once: true, amount: 0.3 };

type Stat = { label: string; icon: React.ReactNode; max: number; suffix?: string };
const statsData: Stat[] = [
  { label: 'Enrolled Students', icon: <Users className="w-8 h-8 text-blue-600" />, max: 1200, suffix: '+' },
  { label: 'Classrooms', icon: <School className="w-8 h-8 text-green-600" />, max: 24 },
  { label: 'Years Established', icon: <Clock className="w-8 h-8 text-purple-600" />, max: 12 },
];

const facilities = [
  'Smart Classes',
  'Library & Reading Room',
  'Computer & Science Labs',
  'Playground & Sports Ground',
  'English / Hindi Medium',
  'Transport Facility',
  'CCTV & Security',
  'Qualified & Experienced Faculty',
];

export default function About() {
  const [stats, setStats] = useState(statsData.map(() => 0));

  useEffect(() => {
    const startTs = Date.now();
    const handle = setInterval(() => {
      const elapsed = Date.now() - startTs;
      setStats(statsData.map((s, i) => {
        const progress = Math.min(1, elapsed / STAT_ANIMATION_DURATION);
        return Math.floor(s.max * progress);
      }));
      if (Date.now() - startTs >= STAT_ANIMATION_DURATION) {
        clearInterval(handle);
        setStats(statsData.map((s) => s.max));
      }
    }, 50);

    return () => clearInterval(handle);
  }, []);

  return (
    <motion.div
      className="px-4 lg:px-8 py-12 max-w-6xl mx-auto space-y-16 text-gray-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Hero */}
      <header className="relative rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="/hero/4.png"
          alt="Aaradhya High School Campus"
          className="w-full h-80 lg:h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end">
          <h1 className="text-4xl lg:text-5xl text-white font-bold p-6">
            About Aradhya High School<br />Rajgarh (Hinauti Block, Sihawal)
          </h1>
        </div>
      </header>

      {/* School Intro */}
      <section className="grid lg:grid-cols-2 gap-8 items-center">
        <motion.div
          className="space-y-4"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={thresholdScroll}
          transition={{ duration: 0.6 }}
        >
          <Info className="w-10 h-10 text-blue-700" />
          <h2 className="text-3xl font-semibold">Who We Are</h2>
          <p>
            Aradhya High School, founded in 20XX, is an English & Hindi medium school committed to academic excellence,
            extracurricular opportunities, and holistic development of students.
          </p>
          <p>
            Located in the heart of Sihawal block, our campus at Rajgarh (Hinauti Block) offers a nurturing, secure,
            and inclusive environment for classes from LKG up to 10<sup>th</sup> standard.
          </p>
        </motion.div>
        <motion.div
          className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={thresholdScroll}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/hero/4.png"
            alt="Aradhya High School Front Gate"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <Target className="mx-auto w-12 h-12 text-green-700" />
          <h2 className="text-3xl font-semibold">Our Mission & Vision</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            className="p-6 bg-blue-50 rounded-2xl shadow-md space-y-3"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={thresholdScroll}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-600" />
              Mission
            </h3>
            <p>
              Empower students through quality education and value‑based learning,
              fostering leadership, creativity, and social responsibility.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-purple-50 rounded-2xl shadow-md space-y-3"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={thresholdScroll}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-purple-600" />
              Vision
            </h3>
            <p>
              Cultivate learners who thrive academically, act ethically,
              and serve their community with compassion and integrity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-4 bg-white rounded-2xl shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {statsData.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-6 border-b sm:border-b-0 sm:border-r last:border-r-0"
            >
              {s.icon}
              <span className="text-4xl lg:text-5xl font-bold my-2">
                {stats[i]}{s.suffix ?? ''}
              </span>
              <span className="text-lg text-gray-600">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="space-y-8">
        <div className="flex items-center gap-3">
          <Award className="w-10 h-10 text-yellow-600" />
          <h2 className="text-3xl font-semibold">Key Facilities</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 text-gray-700">
          {facilities.map((f, idx) => (
            <motion.div
              key={idx}
              className="p-4 bg-gray-50 rounded-lg shadow-sm text-center"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={thresholdScroll}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              {f}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-8">
        <h2 className="text-3xl font-semibold text-center">What Parents & Students Say</h2>
        <div className="space-y-6">
          {[
            {
              quote: 'The teachers at Aradhya are dedicated and caring.',
              author: 'Smt. Verma (Parent)'
            },
            {
              quote: 'Aaradhya school shaped my career with its holistic approach.',
              author: 'Rahul, Alumna'
            }
          ].map((t, i) => (
            <motion.blockquote
              key={i}
              className="p-6 bg-gray-100 rounded-lg italic text-gray-700"
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={thresholdScroll}
              transition={{ delay: i * 0.2, duration: 0.5 }}
            >
              “{t.quote}”
              <footer className="mt-2 font-semibold text-gray-900">— {t.author}</footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* Contact & Location */}
      <section className="space-y-6">
        <h2 className="text-3xl font-semibold flex items-center gap-3">
          <MapPin className="w-8 h-8 text-red-600" />
          Reach Us
        </h2>
        <p>
          Rajgarh, Hinauti Block<br/>
          Sihawal Tehsil, District Sidhi, Madhya Pradesh
        </p>
        <p className="flex items-center gap-2">
          <PhoneCall className="w-6 h-6 text-green-500" /> +91 95849 30124
        </p>
      </section>
    </motion.div>
  );
}

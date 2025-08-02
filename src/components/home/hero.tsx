'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import AdmissionButton from '@/components/reused-comp/admission-popup';
import {
  ArrowRight,
  ShieldCheck,
  BookOpen,
  School,
  Users,
  GraduationCap,
  Bus,
  Play,
  Star,
  Award,
} from 'lucide-react';

const images = [
  '/hero/1.png',
  '/hero/2.png',
  '/hero/3.png',
  '/hero/4.png',
];

export default function Hero() {
  const [stats, setStats] = useState({
    students: 0,
    admissions: 0,
    vans: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => {
        const newStudents = prev.students >= 1000 ? 1000 : prev.students + 25;
        const newAdmissions = prev.admissions >= 250 ? 250 : prev.admissions + 10;
        const newVans = prev.vans >= 6 ? 6 : prev.vans + 1;

        if (newStudents === 1000 && newAdmissions === 250 && newVans === 6) {
          clearInterval(interval);
        }

        return {
          students: newStudents,
          admissions: newAdmissions,
          vans: newVans,
        };
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg ...")`,
          }}
        />
      </div>

      {/* Floating Icons */}
      <div className={`absolute top-20 left-10 w-20 h-20 bg-blue-100 rounded-full ... ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
        <BookOpen className="w-8 h-8 text-blue-600" />
      </div>

      <div className={`absolute top-32 right-16 w-16 h-16 bg-purple-100 rounded-full ... ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
        <GraduationCap className="w-6 h-6 text-purple-600" />
      </div>

      <div className={`absolute bottom-32 left-20 w-12 h-12 bg-green-100 rounded-full ... ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
        <Award className="w-5 h-5 text-green-600" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
            {/* Badge */}
            <div>
              <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                <Star className="w-4 h-4 mr-2" />
                Admission Open - Classes LKG to 10th
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                For Quality Education,
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 block">
                  Aaradhya High School
                </span>
              </h1>
              <p className="text-xl text-gray-600 font-medium">Rajgarh (Hinoti)</p>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Ensure a bright future for your child with experienced teachers, modern facilities, and a safe environment.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-2">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.students.toLocaleString()}+</div>
                <div className="text-sm text-gray-600">Students</div>
              </div>

              <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-2">
                  <GraduationCap className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.admissions.toLocaleString()}+</div>
                <div className="text-sm text-gray-600">Free Admissions</div>
              </div>

              <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-2">
                  <Bus className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.vans}+</div>
                <div className="text-sm text-gray-600">Van Facility</div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Key Facilities:</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  'Computer Lab',
                  'Library',
                  'Smart Classes',
                  'Playground',
                  'English / Hindi Medium',
                ].map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:bg-gray-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group">
                Enroll Now
               
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button> */}
              <AdmissionButton />

              <Button variant="outline" className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-6 rounded-full text-lg font-semibold transition-all duration-300">
                <Play className="mr-2 w-5 h-5" />
                Contact Us
              </Button>
            </div>
          </div>

          {/* Right Content - Image Carousel + Feature Cards */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={images[currentIndex]}
                alt={`Slide ${currentIndex + 1}`}
                className="w-full h-96 lg:h-[500px] object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute top-4 -left-4 bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <School className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Experienced Teachers</div>
                  <div className="text-xs text-gray-600">Expert Faculty</div>
                </div>
              </div>
            </div>

            <div className="absolute top-20 -right-4 bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Free Under RTE</div>
                  <div className="text-xs text-gray-600">Admissions Available</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">CCTV Security</div>
                  <div className="text-xs text-gray-600">24/7 Surveillance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

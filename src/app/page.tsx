// app/page.tsx or app/page.jsx

import CardCaroursal from "@/components/home/carousel";
import ContactAdmission from "@/components/home/contact-admission";
import CTA from "@/components/home/cta";
import Faq from "@/components/home/faq";
import Feature from "@/components/home/feature";
import Testimonials from "@/components/home/testimonials";
import Hero from "@/components/home/hero";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[auto_1fr_auto] items-start justify-items-center min-h-screen px-4 sm:px-8 pt-8 gap-16 sm:pt-12 pb-20">
      <Hero />
      <CardCaroursal />
      <ContactAdmission />
      <CTA />
      <Faq />
      <Feature />
      <Testimonials />
    </div>
  );
}

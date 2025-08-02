'use client';

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-8 w-full overflow-hidden pt-16 pb-8">
      <style jsx global>{`
        .glass {
          backdrop-filter: blur(3px) saturate(180%);
          background: radial-gradient(circle, #fff9 0%, #ffdce64d 60%, #f9f2f4 100%);
          border: 1px solid #ff96b41a;
          justify-content: center;
          align-items: center;
          transition: all .3s;
          display: flex;
        }
        .glass:where(.dark, .dark *) {
          display: flex;
          backdrop-filter: blur(2px) !important;
          background: radial-gradient(circle, #ffffff1a 0%, #1e00001a 60%, #2a0e0e 100%) !important;
          border: 1px solid #ffffff0d !important;
          border-radius: 16px !important;
          justify-content: center !important;
          align-items: center !important;
        }
      `}</style>

      {/* Decorative Background */}
      <div className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-full -translate-x-1/2 select-none">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-rose-600/20 blur-3xl"></div>
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-rose-600/20 blur-3xl"></div>
      </div>

      {/* Main Footer Glass Box */}
      <div className="glass relative mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-2xl px-6 py-10 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="mb-4 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full  text-2xl font-extrabold text-white shadow-md">
            <Image src="/logo.png" alt="Aaradhya High School" width={32} height={32} />
               
            </span>
            <span className="bg-gradient-to-br from-rose-200 to-rose-500 bg-clip-text text-xl font-semibold tracking-tight text-transparent">
              Aaradhya High School
            </span>
          </a>
          <p className="text-foreground mb-6 max-w-xs text-center text-sm md:text-left">
            Aaradhya School में हम बच्चों के सर्वांगीण विकास के लिए समर्पित हैं — 
            शिक्षा, संस्कार और सुरक्षा तीनों को महत्व देते हुए।
          </p>
          <div className="mt-2 flex gap-3 text-rose-400">
            {/* Social icons remain the same */}
            {/* ... */}
          </div>
        </div>

        {/* Navigation Sections */}
        <nav className="flex w-full flex-col gap-9 text-center md:w-auto md:flex-row md:justify-end md:text-left">
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">
              Product / प्रोडक्ट
            </div>
            <ul className="space-y-2">
              <li><a href="#" className="text-foreground/70">Features / विशेषताएँ</a></li>
              <li><a href="#" className="text-foreground/70">Pricing / शुल्क</a></li>
              <li><a href="#" className="text-foreground/70">Integrations / एकीकरण</a></li>
              <li><a href="#" className="text-foreground/70">Updates / अपडेट्स</a></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">
              Company / संस्थान
            </div>
            <ul className="space-y-2">
              <li><a href="#" className="text-foreground/70">About Us / हमारे बारे में</a></li>
              <li><a href="#" className="text-foreground/70">Careers / करियर</a></li>
              <li><a href="#" className="text-foreground/70">Blog / ब्लॉग</a></li>
              <li><a href="#" className="text-foreground/70">Contact / संपर्क करें</a></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">
              Resources / संसाधन
            </div>
            <ul className="space-y-2">
              <li><a href="#" className="text-foreground/70">Docs / दस्तावेज़</a></li>
              <li><a href="#" className="text-foreground/70">Community / समुदाय</a></li>
              <li><a href="#" className="text-foreground/70">Support / सहायता</a></li>
              <li><a href="#" className="text-foreground/70">Security / सुरक्षा</a></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Copyright */}
      <div className="text-foreground relative z-10 mt-10 text-center text-xs">
        <span>&copy; 2025 Aaradhya High School. सभी अधिकार सुरक्षित।</span>
      </div>
    </footer>
  );
}

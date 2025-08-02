import { Globe, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export default function CTA() {
  return (
    <div className="w-full">
      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-20">
        <div
          className="relative isolate w-full overflow-hidden rounded-2xl"
          style={{
            background:
              'linear-gradient(100.5deg,rgba(57,18,241,.4) 29.55%,rgba(164,129,255,.4) 93.8%),radial-gradient(38.35% 93.72% at 18.31% 6.28%,rgba(170,135,252,.8) 0,rgba(61,27,205,.8) 100%)',
          }}
        >
          <img
            alt="bg"
            loading="lazy"
            width="1840"
            height="694"
            className="absolute top-0"
            src="https://blocks.mvp-subha.me/assets/cta/grid.svg"
          />
          <div className="relative isolate overflow-hidden px-4 py-12 sm:px-24">
            <p className="w-fit rounded-xl bg-white px-4 py-1 text-center text-base leading-7 font-semibold text-black uppercase lg:text-left">
              प्रवेश के लिए संपर्क करें
            </p>
            <h2 className="mt-3 max-w-md text-4xl font-semibold text-white md:text-6xl">
              How Can You <span className="text-primary-2">Reach Us</span>?
            </h2>
            <p className="mt-3 max-w-2xl text-base text-gray-300 md:text-lg">
              आराध्या हाई स्कूल, राजगढ़ हिनौती में एल.के.जी से 10वीं तक के लिए प्रवेश प्रारंभ हो चुके हैं।
              आप नीचे दिए गए माध्यमों से संपर्क कर सकते हैं।
            </p>

            <div className="mt-8 flex w-full flex-col justify-between gap-4 text-lg md:flex-row">
              <a
                className="flex items-center gap-2 text-white"
                href="mailto:aaradhyaschool123@gmail.com"
              >
                <Mail className="h-7 w-7 text-red-500" />
                aaradhyaschool123@gmail.com
              </a>
              <a className="flex items-center gap-2 text-white" href="tel:+919644938656">
                <Phone className="h-7 w-7 text-green-500" />
                +91-9644938656 (Principal)
              </a>
              <Link className="flex items-center gap-2 text-white" href="/">
                <Globe className="h-7 w-7 text-blue-500" />
                www.aaradhyaschool.in
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300 text-sm md:text-base">
              <ul className="list-disc ml-4">
                <li>प्रवेश शुल्क में छूट की सुविधा।</li>
                <li>अनुभवी शिक्षकगण व आधुनिक शिक्षण पद्धति।</li>
                <li>आरटीई के अंतर्गत नि:शुल्क प्रवेश उपलब्ध।</li>
              </ul>
              <ul className="list-disc ml-4">
                <li>संपर्क करने पर विस्तृत जानकारी प्राप्त करें।</li>
                <li>विद्यालय समय: सुबह 8:30 से दोपहर 2:30 तक</li>
                <li>स्थान: राजगढ़ हिनौती, सीधी, मध्य प्रदेश</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

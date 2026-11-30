import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Mail, Send, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакти | DigitalKiss",
  description:
    "Зв'яжіться з командою DigitalKiss для консультації щодо розробки сайтів, мобільних додатків, дизайну, анімації та SEO.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="mb-10">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-cyan-400 hover:text-cyan-300 font-mono"
          >
            &larr; На головну
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-3">
            Контакти
          </h1>
          <p className="text-zinc-400 text-base max-w-2xl">
            Маєте ідею для нового проєкту або потрібна технічна консультація? Напишіть нам зручним для вас способом — ми відповідаємо протягом робочого дня.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-6">
            <h2 className="text-2xl font-bold text-white">Прямий зв&apos;язок</h2>

            <div className="space-y-4 text-sm sm:text-base">
              <div className="flex items-start space-x-3">
                <Mail className="text-cyan-400 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-zinc-400 text-xs uppercase font-mono">Електронна пошта</p>
                  <a
                    href="mailto:dariya.buksina@digitalkiss.pro"
                    className="text-white hover:text-cyan-400 font-medium block"
                  >
                    dariya.buksina@digitalkiss.pro
                  </a>
                  <a
                    href="mailto:dashika.buksina@gmail.com?subject=Запит site DigitalKiss"
                    className="text-zinc-300 hover:text-cyan-400 block mt-0.5"
                  >
                    dashika.buksina@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Send className="text-emerald-400 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-zinc-400 text-xs uppercase font-mono">Telegram</p>
                  <a
                    href="https://t.me/digitalkiss_IT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 font-medium"
                  >
                    @digitalkiss_IT
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="text-purple-400 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-zinc-400 text-xs uppercase font-mono">Графік роботи</p>
                  <p className="text-zinc-200">Пн – Пт: 09:00 – 19:00 (EET)</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="text-amber-400 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-zinc-400 text-xs uppercase font-mono">Локація</p>
                  <p className="text-zinc-200">Україна • Працюємо з клієнтами по всьому світу</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-white">Безкоштовна консультація</h2>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Опишіть ваш проєкт (лендінг, інтернет-магазин, мобільний додаток, 3D-анімація чи гра), і наша команда підготує попередню оцінку термінів, технологічного стеку та вартості.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:dariya.buksina@digitalkiss.pro?subject=Консультація щодо проєкту DigitalKiss"
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                <Mail size={18} />
                <span>Написати на Email</span>
              </a>
              <a
                href="https://t.me/digitalkiss_IT"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-2xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-bold text-sm transition-colors"
              >
                <Send size={18} />
                <span>Написати в Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

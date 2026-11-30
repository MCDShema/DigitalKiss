import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Умови використання | DigitalKiss",
  description:
    "Умови використання веб-сайту DigitalKiss, правила інтелектуальної власності та надання IT-послуг.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-cyan-400 hover:text-cyan-300 font-mono"
          >
            &larr; На головну
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-2">
            Умови використання
          </h1>
          <p className="text-zinc-400 text-sm font-mono">
            Останнє оновлення: 27 листопада 2026 року
          </p>
        </div>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 sm:p-10">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. Прийняття умов</h2>
            <p>
              Користуючись веб-сайтом <strong>DigitalKiss</strong> (https://digitalkiss.pro), ви погоджуєтеся з цими Умовами використання. Якщо ви не згодні з будь-яким пунктом цих умов, будь ласка, припиніть використання сайту.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. Інтелектуальна власність</h2>
            <p>
              Усі матеріали, розміщені на цьому сайті, включаючи тексти, графіку, логотипи, ілюстрації, відеоматеріали, дизайн інтерфейсу та програмний код, є власністю компанії DigitalKiss або використовуються на законних підставах і захищені законами про авторське право. Копіювання, розповсюдження або комерційне використання матеріалів без попередньої письмової згоди правовласника заборонено.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Інформаційний характер та послуги</h2>
            <p>
              Інформація на сайті носить ознайомчий та освітній характер (включаючи статті блогу про веб-розробку, мобільні додатки, 3D-графіку, SEO та дизайн). Вартість, терміни та технічні деталі розробки проєктів визначаються індивідуально після проведення консультації та затвердження технічного завдання.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. Зовнішні посилання та реклама</h2>
            <p>
              Сайт може містити посилання на сторонні ресурси та рекламні оголошення (включно з Google AdSense). DigitalKiss не несе відповідальності за зміст, політику конфіденційності або доступність сторонніх веб-сайтів.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Обмеження відповідальності</h2>
            <p>
              Команда DigitalKiss докладає всіх зусиль для забезпечення точності та актуальності інформації на сайті, проте не гарантує відсутності технічних збоїв або помилок і не несе відповідальності за будь-які прямі чи непрямі збитки, пов&apos;язані з використанням матеріалів сайту.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. Зміни умов та контакти</h2>
            <p>
              Ми залишаємо за собою право оновлювати ці Умови використання в будь-який час. З усіх питань звертайтеся на електронну пошту{" "}
              <a href="mailto:dariya.buksina@digitalkiss.pro" className="text-cyan-400 hover:underline">
                dariya.buksina@digitalkiss.pro
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

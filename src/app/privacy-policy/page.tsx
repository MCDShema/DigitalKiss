import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Політика конфіденційності | DigitalKiss",
  description:
    "Політика конфіденційності та використання файлів cookie на сайті DigitalKiss, включаючи умови показу реклами Google AdSense.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
            Політика конфіденційності
          </h1>
          <p className="text-zinc-400 text-sm font-mono">
            Останнє оновлення: 27 листопада 2026 року
          </p>
        </div>

        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm sm:text-base bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 sm:p-10">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. Загальні положення</h2>
            <p>
              Ця Політика конфіденційності описує, як веб-сайт <strong>DigitalKiss</strong> (
              <a href="https://digitalkiss.pro" className="text-cyan-400 hover:underline">
                https://digitalkiss.pro
              </a>
              ) збирає, використовує та захищає інформацію, яку ви надаєте під час користування сайтом. Ми поважаємо вашу приватність та дотримуємося міжнародних стандартів захисту даних, включаючи Загальний регламент про захист даних (GDPR) для користувачів з Європейської економічної зони (ЄЕЗ) та Великобританії.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              2. Файли cookie та реклама Google AdSense
            </h2>
            <p>
              Наш сайт використовує файли cookie для покращення користувацького досвіду, аналізу трафіку та показу релевантних рекламних оголошень.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-300">
              <li>
                Сторонні постачальники, включаючи <strong>Google</strong>, використовують файли cookie для показу оголошень на основі попередніх відвідувань користувачем цього веб-сайту або інших веб-сайтів в Інтернеті.
              </li>
              <li>
                Використання компанією Google рекламних файлів cookie дає змогу їй та її партнерам показувати оголошення вашим користувачам на основі їхніх відвідувань ваших сайтів та/або інших сайтів в Інтернеті.
              </li>
              <li>
                Користувачі можуть відмовитися від персоналізованої реклами, відвідавши сторінку{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  Налаштування реклами Google
                </a>
                . Також ви можете відмовитися від використання файлів cookie сторонніх постачальників для персоналізованої реклами на сайті{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  www.aboutads.info
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Збір та використання інформації</h2>
            <p>
              Під час відвідування сайту автоматично можуть фіксуватися технічні дані (IP-адреса у знеособленому вигляді, тип браузера, мова інтерфейсу, тип пристрою, час відвідування та переглянуті сторінки). Ці дані використовуються виключно для забезпечення стабільної роботи ресурсу, безпеки та аналітики.
            </p>
            <p>
              Якщо ви звертаєтеся до нас через електронну пошту або месенджери (Telegram), надані вами контактні дані (ім&apos;я, email, опис проєкту) використовуються лише для відповіді на ваш запит та надання технічної консультації. Ми не продаємо і не передаємо ваші персональні дані третім особам, за винятком випадків, передбачених законодавством.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. Згода користувача та керування cookie</h2>
            <p>
              Під час першого відвідування сайту ви можете прийняти або відхилити використання необов&apos;язкових файлів cookie через банер згоди. Ви також можете у будь-який момент змінити налаштування файлів cookie у своєму браузері, заблокувавши або видаливши їх. Зверніть увагу, що відключення деяких файлів cookie може вплинути на коректність відображення окремих функцій сайту.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Права користувачів (GDPR)</h2>
            <p>
              Користувачі мають право на доступ до своїх персональних даних, їх виправлення, видалення або обмеження обробки, а також право на відкликання згоди на обробку даних у будь-який час.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. Контактна інформація</h2>
            <p>
              Якщо у вас виникли запитання щодо цієї Політики конфіденційності або обробки даних, зв&apos;яжіться з нами:
            </p>
            <ul className="list-none space-y-1 text-zinc-300">
              <li>
                Email:{" "}
                <a href="mailto:dariya.buksina@digitalkiss.pro" className="text-cyan-400 hover:underline">
                  dariya.buksina@digitalkiss.pro
                </a>{" "}
                /{" "}
                <a href="mailto:dashika.buksina@gmail.com" className="text-cyan-400 hover:underline">
                  dashika.buksina@gmail.com
                </a>
              </li>
              <li>
                Telegram:{" "}
                <a
                  href="https://t.me/digitalkiss_IT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  @digitalkiss_IT
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

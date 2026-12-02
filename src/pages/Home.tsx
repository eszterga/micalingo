import AppLink from '../components/AppLink';
import { useAuth } from '../AuthContext';
import { useI18n } from '../I18nContext';
import { Capacitor } from '@capacitor/core';
import { trackEvent } from '../lib/analytics';
import { LEARN_GUIDES, guideDescription, guideTitle, type LearnLang } from '../lib/learnContent';

const SUPPORT_EMAIL = 'support.micalingo@gmail.com';

function HomeAbout({ text, supportLabel }: { text: string; supportLabel: string }) {
  const parts = text.split('{support_link}');
  const openSupport = () => {
    window.dispatchEvent(new CustomEvent('openSupportModal'));
  };

  if (parts.length < 2) {
    return <p className="font-medium text-gray-700 leading-relaxed">{text}</p>;
  }

  return (
    <p className="font-medium text-gray-700 leading-relaxed">
      {parts[0]}
      <button
        type="button"
        onClick={openSupport}
        className="font-bold text-pink-600 hover:text-pink-700 underline underline-offset-2 transition-colors"
      >
        {supportLabel}
      </button>
      {parts[1]}
    </p>
  );
}

function HomeDisclaimer({ text }: { text: string }) {
  const parts = text.split('{email}');
  return (
    <p className="mt-3 text-xs md:text-sm font-medium text-gray-500 leading-relaxed">
      {parts[0]}
      <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-2 hover:text-gray-700">
        {SUPPORT_EMAIL}
      </a>
      {parts[1] || ''}
    </p>
  );
}

export default function Home() {
  const { user } = useAuth();
  const { t, language } = useI18n();
  const lang = language as LearnLang;

  const flyingWords = [
    { text: "der Hund", left: "10%", delay: "0s", duration: "12s" },
    { text: "sprechen", left: "30%", delay: "2s", duration: "15s" },
    { text: "das Haus", left: "70%", delay: "1s", duration: "10s" },
    { text: "schnell", left: "85%", delay: "4s", duration: "14s" },
    { text: "die Frau", left: "50%", delay: "6s", duration: "11s" },
    { text: "lernen", left: "20%", delay: "5s", duration: "16s" },
    { text: "wunderschön", left: "60%", delay: "8s", duration: "13s" },
    { text: "das Auto", left: "80%", delay: "10s", duration: "12s" },
    { text: "die Katze", left: "5%", delay: "7s", duration: "12s" },
    { text: "fliegen", left: "90%", delay: "3s", duration: "10s" }
  ];

  return (
    <div className="relative min-h-[85vh] w-full flex flex-col items-center justify-start pt-12 md:pt-24 pb-12">
      <style>{`
        @keyframes float-up {
          0% { top: 110%; transform: rotate(-10deg) scale(0.8); opacity: 0; }
          10% { opacity: 0.2; }
          90% { opacity: 0.2; }
          100% { top: -10%; transform: rotate(10deg) scale(1.2); opacity: 0; }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .flying-word {
          position: absolute;
          color: rgba(30, 58, 138, 0.5);
          font-weight: 900;
          font-size: 1.2rem;
          animation: float-up linear infinite;
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
        }
        @media (min-width: 768px) {
          .flying-word { font-size: 2rem; }
        }
      `}</style>
      
      {flyingWords.map((word, i) => (
        <div key={i} className="flying-word hidden md:block" style={{ left: word.left, animationDelay: word.delay, animationDuration: word.duration }}>
          {word.text}
        </div>
      ))}

      <div className="text-center z-10 mb-16 relative w-full max-w-4xl mx-auto px-4" style={{ animation: "0.8s ease-out 0s 1 normal both running fade-in-up" }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-white shadow-sm backdrop-blur-md mb-6 text-blue-800 font-bold text-sm tracking-wider uppercase">
          <span className="text-lg leading-none">🚀</span> {t("title") || "Create your own quizzes"}
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 pb-3 leading-tight tracking-tight">
          {t("home_h1") || "Quiz engine to support your self-study journey"}
        </h1>
        <p className="text-lg md:text-2xl text-blue-900/70 mt-4 font-medium max-w-2xl mx-auto leading-relaxed">
          {t("ready_to_learn") || "Learn German with free, ready-made German-Hungarian quizzes, or create new ones from your own dictionary and vocabulary! With your Google account you can create your own library and study other languages too, or even math and history challenges."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto z-10 px-4">
        <AppLink to="/quizzes" className="group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animation: "fade-in-up 0.8s ease-out 0.1s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("quizzes") || "Quizzes"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">🎯</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("quizzes_subtitle") || "Choose a topic to practice."}</p>
          </div>
        </AppLink>

        <AppLink to="/library" className="group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animation: "fade-in-up 0.8s ease-out 0.2s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("library") || "Library"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">📚</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("library_subtitle") || "Browse the vocabulary collection, or create your own reading and listening collection."}</p>
          </div>
        </AppLink>

        <AppLink to="/grammar" className="group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animation: "fade-in-up 0.8s ease-out 0.3s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("grammar") || "Grammar"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">🧩</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("grammar_page_subtitle") || "Read through the German cases, tenses, articles, adjective endings, and prepositions."}</p>
          </div>
        </AppLink>

        <AppLink to="/statistics" className="group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animation: "fade-in-up 0.8s ease-out 0.4s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("statistics") || "Statistics"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">📈</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("statistics_page_subtitle") || "Track your learning progress over time."}</p>
          </div>
        </AppLink>

        <AppLink to="/import" className={`group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden ${!user ? "opacity-80 grayscale-[40%]" : ""}`} style={{ animation: "fade-in-up 0.8s ease-out 0.5s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("import_data") || "Import Data"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">📥</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("upload_new_materials") || "Upload new words and phrases."}</p>
            {!user && <span className="inline-flex items-center justify-center gap-1.5 mt-3 text-[10px] font-bold bg-gray-100 text-gray-500 px-3 py-1 rounded-full uppercase shadow-sm"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>{t("login_required") || "Login required"}</span>}
          </div>
        </AppLink>

        <AppLink to="/settings" className="group relative flex flex-col items-center justify-center text-center p-6 md:p-8 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animation: "fade-in-up 0.8s ease-out 0.6s both" }}>
          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="font-extrabold text-gray-900 group-hover:text-blue-700 transition-colors text-2xl drop-shadow-sm mb-4">{t("settings") || "Settings"}</h2>
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-gray-100">⚙️</div>
            <p className="text-gray-600 font-medium text-sm leading-relaxed">{t("settings_subtitle") || "Here you can manage your account and the app settings"}</p>
          </div>
        </AppLink>
      </div>

      <section className="relative z-10 w-full max-w-4xl mx-auto px-4 mt-14 md:mt-16" style={{ animation: "fade-in-up 0.8s ease-out 0.65s both" }}>
        <article className="text-left bg-white/75 backdrop-blur-xl border border-white rounded-[1.75rem] p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <HomeAbout text={t('home_about')} supportLabel={t('support_micalingo')} />
          <HomeDisclaimer text={t('home_disclaimer')} />
        </article>
        <div className="mt-8 mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950 mb-2">{t('home_how_heading')}</h2>
          <p className="text-gray-700 font-medium leading-relaxed">{t('home_guides_intro')}</p>
        </div>
        <ul className="space-y-3">
          {LEARN_GUIDES.map((guide) => (
            <li key={guide.slug}>
              <AppLink
                to={`/learn/${guide.slug}`}
                className="block p-5 rounded-[1.25rem] bg-white/75 backdrop-blur-xl border border-white hover:border-blue-200 hover:bg-white transition-colors shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <h2 className="text-lg font-extrabold text-blue-950 mb-1">{guideTitle(guide, lang)}</h2>
                <p className="text-sm text-gray-700 font-medium leading-relaxed">{guideDescription(guide, lang)}</p>
              </AppLink>
            </li>
          ))}
        </ul>
      </section>

      {/* Android Download App Button (Centered below grid) */}
      {!Capacitor.isNativePlatform() && (
        <div className="flex flex-col items-center w-full mt-8 md:mt-12 z-10 px-4" style={{ animation: "fade-in-up 0.8s ease-out 0.7s both" }}>
          <a 
            href="/MicaLingo_v7.apk" 
            download="MicaLingo_v7.apk"
            onClick={() => trackEvent('app_download', { source: 'home' })}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-purple-600 text-white hover:bg-purple-700 font-bold text-base rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4 4m0 0l4-4m-4 4V4"></path></svg>
            {t("download_android") || "Download Android App"}
          </a>
          <p className="mt-3 text-sm text-blue-900/60 font-medium max-w-md text-center">
            {t("android_install_note") || "Note: Since this app is downloaded directly, your phone may show a security warning. Click 'More details' then 'Install anyway' to proceed."}
          </p>
        </div>
      )}

      <nav className="relative z-10 w-full max-w-4xl mx-auto px-4 mt-8 md:mt-10 flex flex-wrap justify-center gap-2" aria-label={`${t("quizzes")}, ${t("library")}, ${t("grammar")}`}>
        <AppLink to="/quizzes" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("home_link_quiz_engine")}</AppLink>
        <AppLink to="/quizzes?tab=personal" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("home_link_self_made")}</AppLink>
        <AppLink to="/learn" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("home_link_self_study")}</AppLink>
        <AppLink to="/grammar" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("grammar")}</AppLink>
        <AppLink to="/library" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("library")}</AppLink>
        <AppLink to="/vocabulary" className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-100 text-sm font-bold text-blue-800 hover:border-blue-300 hover:bg-white transition-colors">{t("vocabulary")}</AppLink>
      </nav>
    </div>
  );
}

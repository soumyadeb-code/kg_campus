import { useEffect } from 'react';
import { GraduationCap, Sparkles, Star, Sun } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { SCHOOL_INFO } from '../../data/campusData';

export function SplashScreen() {
  const { setAuthStage } = useCampus();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAuthStage('welcome');
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [setAuthStage]);

  return (
    <main
      onClick={() => setAuthStage('welcome')}
      className="min-h-screen w-full bg-light-background dark:bg-dark-background relative overflow-hidden flex flex-col justify-between items-center px-6 py-12 cursor-pointer select-none"
    >
      {/* Decorative sunny pastel circles */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-light-primary-container dark:bg-dark-primary-container/50 opacity-75 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-light-primary-container dark:bg-dark-primary-container/50 opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <Sparkles
        className="absolute top-24 left-8 sm:left-16 w-5 h-5 text-warning opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <Star
        className="absolute bottom-32 right-8 sm:right-16 w-5 h-5 text-light-primary dark:text-dark-primary opacity-75 pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      />

      {/* Top spacer */}
      <div className="h-8" />

      {/* Center Brand Lockup */}
      <section className="relative z-10 flex flex-col items-center text-center gap-4 kg-animate-enter">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-light-surface dark:bg-dark-surface border-4 border-light-primary-container dark:border-dark-primary-container flex items-center justify-center shadow-md">
            <GraduationCap className="w-11 h-11 text-light-primary dark:text-dark-primary" aria-hidden="true" />
          </div>
          <div
            className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex items-center justify-center"
            aria-hidden="true"
          >
            <Sun className="w-4 h-4 text-warning" fill="currentColor" />
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <h1 className="font-headline font-bold text-3xl sm:text-4xl text-light-primary dark:text-dark-primary tracking-tight">
            {SCHOOL_INFO.platform}
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant font-semibold">
            Learn, play, and shine together.
          </p>
        </div>
      </section>

      {/* Bottom Loading & Attribution */}
      <footer className="relative z-10 w-full max-w-xs flex flex-col items-center gap-6">
        <div className="w-full max-w-[200px] flex flex-col items-center gap-2.5">
          <div
            className="w-full h-1.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container overflow-hidden"
            role="progressbar"
            aria-label="Checking your school session"
          >
            <div className="w-1/2 h-full rounded-full bg-light-primary dark:bg-dark-primary kg-loader-bar" />
          </div>
          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Checking your school session...
          </span>
        </div>

        <div className="flex items-center gap-1.5 pt-3 border-t border-light-outline dark:border-dark-outline w-full justify-center">
          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Powered by
          </span>
          <span className="font-headline font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
            {SCHOOL_INFO.vendor}
          </span>
        </div>
      </footer>
    </main>
  );
}

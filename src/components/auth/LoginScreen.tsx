import { useState, type FormEvent } from 'react';
import { ArrowLeft, IdCard, Phone } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { CAMPUS_IMAGES, SCHOOL_INFO } from '../../data/campusData';
import { SafeImage } from '../ui/SafeImage';

export function LoginScreen() {
  const { setAuthStage, loginSchoolId, loginPhone, setLoginCredentials } = useCampus();
  const [schoolId, setSchoolId] = useState(loginSchoolId);
  const [phone, setPhone] = useState(loginPhone);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedId = schoolId.trim();
    const cleanedPhone = phone.trim();
    if (cleanedId.length < 4) {
      setError('Please enter your School ID (for example, 24KR007).');
      return;
    }
    const digits = cleanedPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    setError(null);
    setLoginCredentials(cleanedId.toUpperCase(), cleanedPhone);
    setAuthStage('otp');
  };

  return (
    <main className="min-h-screen w-full bg-light-background dark:bg-dark-background relative overflow-hidden flex flex-col">
      <div
        className="absolute -top-14 -right-14 w-44 h-44 lg:w-72 lg:h-72 rounded-full bg-light-primary-container dark:bg-dark-primary-container/50 opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md mx-auto flex-1 flex flex-col justify-between px-4 sm:px-6 py-6 gap-5">
        {/* Top Back Bar */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setAuthStage('welcome')}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface shadow-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Powered by {SCHOOL_INFO.vendor}
          </span>
        </header>

        <div className="flex flex-col gap-4 my-auto kg-animate-enter">
          {/* School Branding Card */}
          <section className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex items-center gap-3.5">
            <SafeImage
              src={CAMPUS_IMAGES.schoolCrest}
              alt={`${SCHOOL_INFO.name} crest`}
              fallbackLabel="OP"
              className="w-12 h-12 rounded-full object-cover border-2 border-light-primary-container dark:border-dark-primary-container shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <h2 className="font-semibold text-base text-light-on-surface dark:text-dark-on-surface truncate">
                {SCHOOL_INFO.name}
              </h2>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {SCHOOL_INFO.session} · Bengaluru
              </p>
            </div>
          </section>

          {/* Login Form Card */}
          <section className="p-5 sm:p-6 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline font-semibold text-2xl text-light-primary dark:text-dark-primary">
                Welcome back
              </h1>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sign in with your School ID and registered WhatsApp number.
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
              <label className="w-full flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  School ID
                </span>
                <div className="relative flex items-center">
                  <IdCard
                    className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={schoolId}
                    onChange={(e) => {
                      setSchoolId(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g. 24KR007"
                    autoComplete="username"
                    className="w-full pl-11 pr-3.5 py-3 rounded-lg bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-sm font-mono placeholder:text-light-on-surface-variant/70 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="w-full flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  WhatsApp Number
                </span>
                <div className="relative flex items-center">
                  <Phone
                    className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g. +91 98765 43210"
                    autoComplete="tel"
                    className="w-full pl-11 pr-3.5 py-3 rounded-lg bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-sm tabular-nums placeholder:text-light-on-surface-variant/70 focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>

              {error && (
                <p role="alert" className="text-xs font-medium text-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-headline font-semibold text-base shadow-sm hover:opacity-95 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Sign In</span>
              </button>
            </form>
          </section>
        </div>

        <footer className="text-center pb-2">
          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            First time here? Ask your school office to activate your account.
          </p>
        </footer>
      </div>
    </main>
  );
}

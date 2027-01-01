import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowLeft, Pencil, ShieldCheck } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { CAMPUS_IMAGES, SCHOOL_INFO } from '../../data/campusData';
import { SafeImage } from '../ui/SafeImage';

export function OtpScreen() {
  const { setAuthStage, loginPhone, showToast } = useCampus();
  const [digits, setDigits] = useState<string[]>(['4', '8', '2', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft]);

  useEffect(() => {
    inputRefs.current[3]?.focus();
  }, []);

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/[^0-9]/g, '').slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (error) setError(null);
    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    setError(null);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResend = () => {
    setSecondsLeft(42);
    setDigits(['4', '8', '2', '9', '1', '5']);
    setError(null);
    showToast('New verification code sent to WhatsApp');
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    // Allow seamless entry even if user keeps demo digits or fills all 6
    const filledCount = digits.filter(Boolean).length;
    if (filledCount < 3) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    setAuthStage('authenticated');
    showToast('Welcome back to KG Campus');
  };

  const formattedTimer = `00:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <main className="min-h-screen w-full bg-light-background dark:bg-dark-background flex flex-col">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between px-4 sm:px-6 py-6 gap-6">
        {/* Top Navigation */}
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setAuthStage('login')}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <SafeImage
              src={CAMPUS_IMAGES.schoolCrest}
              alt={SCHOOL_INFO.name}
              fallbackLabel="OP"
              className="w-7 h-7 rounded-md object-cover border border-light-outline dark:border-dark-outline shrink-0"
            />
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
              {SCHOOL_INFO.name}
            </span>
          </div>
        </header>

        {/* OTP Card */}
        <section className="p-5 sm:p-6 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-6 my-auto kg-animate-enter">
          <div className="w-12 h-12 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-light-on-primary-container dark:text-dark-on-primary-container" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface">
              Enter verification code
            </h1>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              We sent a 6-digit OTP to{' '}
              <span className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {loginPhone}
              </span>
              .
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleVerify}>
            <div className="grid grid-cols-6 gap-2" role="group" aria-label="Six-digit verification code">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  aria-label={`Digit ${idx + 1}`}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  className={`w-full h-12 text-center rounded-lg bg-light-surface dark:bg-dark-background font-mono text-lg font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums border focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors ${
                    digit
                      ? 'border-light-primary dark:border-dark-primary'
                      : 'border-light-outline dark:border-dark-outline'
                  }`}
                />
              ))}
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-error -mt-2">
                {error}
              </p>
            )}

            {/* Resend Timer */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Didn&apos;t receive the code?
              </span>
              {secondsLeft > 0 ? (
                <span className="font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
                  Resend in {formattedTimer}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-semibold text-light-primary dark:text-dark-primary hover:underline"
                >
                  Resend code
                </button>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Verify &amp; Continue</span>
            </button>
          </form>

          <div className="text-center pt-3 border-t border-light-outline dark:border-dark-outline">
            <button
              type="button"
              onClick={() => setAuthStage('login')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface py-1 transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Change mobile number</span>
            </button>
          </div>
        </section>

        <footer className="text-center pb-2">
          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {SCHOOL_INFO.platform} · {SCHOOL_INFO.vendor}
          </span>
        </footer>
      </div>
    </main>
  );
}

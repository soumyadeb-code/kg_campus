import { useCallback, useEffect, useState } from 'react';
import { Brain, Calculator, Check, Play, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

interface MathQuestion {
  prompt: string;
  answer: number;
  options: number[];
}

function makeMathQuestion(level: number): MathQuestion {
  const max = level === 1 ? 15 : 25;
  const a = 3 + Math.floor(Math.random() * max);
  const b = 2 + Math.floor(Math.random() * (level === 1 ? 10 : 12));
  const useSub = Math.random() < 0.35;
  const answer = useSub ? Math.max(a, b) - Math.min(a, b) : a + b;
  const prompt = useSub ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`;
  const set = new Set<number>([answer]);
  while (set.size < 4) {
    const offset = Math.floor(Math.random() * 9) - 4;
    const candidate = Math.max(0, answer + (offset === 0 ? 3 : offset));
    set.add(candidate);
  }
  return {
    prompt,
    answer,
    options: Array.from(set).sort(() => Math.random() - 0.5),
  };
}

const MEMORY_SYMBOLS = ['★', '◆', '▲', '●', '✿', '♣'];

interface MemoryCard {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

function createDeck(): MemoryCard[] {
  const pairs = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS]
    .sort(() => Math.random() - 0.5)
    .map((symbol, idx) => ({
      id: idx,
      symbol,
      flipped: false,
      matched: false,
    }));
  return pairs;
}

export function GamesDashboard() {
  const { activeStudent, addGamePoints, gameBestScores } = useCampus();
  const [activeGame, setActiveGame] = useState<'hub' | 'math' | 'memory'>('hub');

  // Math Sprint state
  const [question, setQuestion] = useState<MathQuestion>(() => makeMathQuestion(1));
  const [mathScore, setMathScore] = useState(0);
  const [mathRound, setMathRound] = useState(1);
  const [mathFinished, setMathFinished] = useState(false);
  const [mathFeedback, setMathFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Memory Match state
  const [deck, setDeck] = useState<MemoryCard[]>(() => createDeck());
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [memoryFinished, setMemoryFinished] = useState(false);

  const startMath = () => {
    setMathScore(0);
    setMathRound(1);
    setMathFinished(false);
    setMathFeedback(null);
    setQuestion(makeMathQuestion(1));
    setActiveGame('math');
  };

  const answerMath = (choice: number) => {
    if (mathFeedback || mathFinished) return;
    const isCorrect = choice === question.answer;
    setMathFeedback(isCorrect ? 'correct' : 'wrong');
    const nextScore = isCorrect ? mathScore + 20 : mathScore;
    if (isCorrect) setMathScore(nextScore);

    window.setTimeout(() => {
      setMathFeedback(null);
      if (mathRound >= 5) {
        setMathFinished(true);
        addGamePoints('mathSprint', Math.round(nextScore / 4), nextScore);
      } else {
        setMathRound((r) => r + 1);
        setQuestion(makeMathQuestion(mathRound >= 3 ? 2 : 1));
      }
    }, 450);
  };

  const startMemory = useCallback(() => {
    setDeck(createDeck());
    setSelectedIds([]);
    setMoves(0);
    setMemoryFinished(false);
    setActiveGame('memory');
  }, []);

  const flipCard = (id: number) => {
    if (selectedIds.length === 2) return;
    const card = deck.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const updated = deck.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    const nextSelected = [...selectedIds, id];
    setDeck(updated);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      const first = updated.find((c) => c.id === nextSelected[0]);
      const second = updated.find((c) => c.id === nextSelected[1]);
      if (first && second && first.symbol === second.symbol) {
        window.setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) =>
              c.id === first.id || c.id === second.id ? { ...c, matched: true } : c
            )
          );
          setSelectedIds([]);
        }, 300);
      } else {
        window.setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) =>
              c.id === nextSelected[0] || c.id === nextSelected[1]
                ? { ...c, flipped: false }
                : c
            )
          );
          setSelectedIds([]);
        }, 650);
      }
    }
  };

  useEffect(() => {
    if (activeGame !== 'memory' || memoryFinished) return;
    if (deck.length > 0 && deck.every((c) => c.matched)) {
      setMemoryFinished(true);
      const score = Math.max(40, 140 - moves * 6);
      addGamePoints('memoryMatch', 20, score);
    }
  }, [activeGame, addGamePoints, deck, memoryFinished, moves]);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface">
            Brain Gym
          </h1>
          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Playful learning challenges for {activeStudent.firstName}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
          <Trophy className="w-4 h-4" aria-hidden="true" />
          {activeStudent.points} pts
        </span>
      </header>

      {activeGame === 'hub' && (
        <>
          {/* Hero Score Card */}
          <section className="relative overflow-hidden p-5 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-between gap-4 shadow-sm">
            <div className="absolute -top-6 -right-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none" aria-hidden="true" />
            <div className="flex flex-col gap-1 z-10">
              <span className="text-xs font-medium opacity-90">Daily Learning Streak</span>
              <span className="font-headline font-bold text-2xl tabular-nums">
                {activeStudent.points} Star Points
              </span>
              <span className="text-xs opacity-90">
                Complete a round to earn bonus points for Class {activeStudent.shortClass.replace('Class ', '')}.
              </span>
            </div>
            <span className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0 z-10">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </span>
          </section>

          {/* Game Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <article className="p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <span className="w-12 h-12 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <Calculator className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Best: {gameBestScores.mathSprint}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface">
                  Quick Math Sprint
                </h2>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  Five crisp addition and subtraction puzzles designed to sharpen mental calculation speed.
                </p>
              </div>
              <button
                type="button"
                onClick={startMath}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Play Math Sprint</span>
              </button>
            </article>

            <article className="p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <span className="w-12 h-12 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <Brain className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Best: {gameBestScores.memoryMatch}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface">
                  Memory Match
                </h2>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  Flip and pair all six matching symbols in as few moves as possible to build focus.
                </p>
              </div>
              <button
                type="button"
                onClick={startMemory}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Play Memory Match</span>
              </button>
            </article>
          </section>
        </>
      )}

      {activeGame === 'math' && (
        <section className="max-w-lg mx-auto w-full p-5 sm:p-6 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {mathFinished ? 'Round Complete' : `Question ${mathRound} of 5`}
            </span>
            <button
              type="button"
              onClick={() => setActiveGame('hub')}
              className="text-xs font-semibold text-light-on-surface-variant hover:text-light-on-surface"
            >
              Back to Hub
            </button>
          </div>

          {!mathFinished ? (
            <>
              <div className="p-8 rounded-2xl bg-light-primary-container dark:bg-dark-primary-container text-center flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-light-on-primary-container dark:text-dark-on-primary-container">
                  Solve quickly
                </span>
                <span className="font-headline font-bold text-4xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {question.prompt} = ?
                </span>
                {mathFeedback && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold pt-1 ${
                      mathFeedback === 'correct'
                        ? 'text-success'
                        : 'text-error'
                    }`}
                  >
                    {mathFeedback === 'correct' ? (
                      <>
                        <Check className="w-4 h-4" /> Correct! +20 pts
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4" /> Answer was {question.answer}
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {question.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => answerMath(opt)}
                    className="py-4 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline font-headline font-semibold text-xl text-light-on-surface dark:text-dark-on-surface tabular-nums hover:border-light-primary dark:hover:border-dark-primary active:scale-[0.98] transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="py-6 flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
                <Trophy className="w-8 h-8" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-headline font-bold text-2xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  Score: {mathScore} / 100
                </h2>
                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  You earned +{Math.round(mathScore / 4)} Brain Gym points!
                </p>
              </div>
              <div className="w-full grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={startMath}
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={() => setActiveGame('hub')}
                  className="py-3 rounded-full bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {activeGame === 'memory' && (
        <section className="max-w-lg mx-auto w-full p-5 sm:p-6 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Moves: {moves}
            </span>
            <button
              type="button"
              onClick={() => setActiveGame('hub')}
              className="text-xs font-semibold text-light-on-surface-variant hover:text-light-on-surface"
            >
              Back to Hub
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {deck.map((card) => {
              const visible = card.flipped || card.matched;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => flipCard(card.id)}
                  aria-label={visible ? `Symbol ${card.symbol}` : 'Hidden card'}
                  className={`aspect-square rounded-xl font-headline text-2xl font-bold flex items-center justify-center transition-all active:scale-95 ${
                    card.matched
                      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary border-2 border-light-primary dark:border-dark-primary'
                      : visible
                      ? 'bg-light-surface dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface border-2 border-light-primary'
                      : 'bg-light-primary dark:bg-dark-primary text-transparent hover:opacity-90'
                  }`}
                >
                  {visible ? card.symbol : '?'}
                </button>
              );
            })}
          </div>

          {memoryFinished && (
            <div className="p-4 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex flex-col items-center text-center gap-3">
              <div className="font-headline font-semibold text-base text-light-on-primary-container dark:text-dark-on-primary-container">
                All pairs matched in {moves} moves! +20 pts earned
              </div>
              <button
                type="button"
                onClick={startMemory}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Play Again
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

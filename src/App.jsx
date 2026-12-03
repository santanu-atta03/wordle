import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  Lightbulb,
  BarChart3,
  HelpCircle,
  Settings,
  X,
  Lock,
} from "lucide-react";
import Board from "./components/Board";
import Keyboard from "./components/Keyboard";
import { ThemeProvider } from "./components/shared/ThemeContext";
import { ThemeContext } from "./components/shared/theme";
import {
  evaluateGuess,
  getTodayPuzzle,
  MAX_GUESSES,
  WORD_LENGTH,
} from "./utils/wordleDaily";
import { validateEnglishWord } from "./utils/validateEnglishWord";

const PRIORITY = { green: 3, orange: 2, grey: 1 };

export const NIKE_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;700&display=swap");

.nk-root {
  --nk-ink: #f8f8f8;
  --nk-on-ink: #ffffff;
  --nk-canvas: #000000;
  --nk-cloud: #19252d;
  --nk-hairline: #34434b;
  --nk-hairline-soft: #28363d;
  --nk-charcoal: #34434b;
  --nk-mute: #9aa8ad;
  --nk-stone: #9e9ea0;
  --nk-success: #3d806e;
  --nk-orange: #ae7f3e;
  --nk-ease: cubic-bezier(0.22, 1, 0.36, 1);
  font-family: "Helvetica Now Text", "Helvetica Neue", "Inter", Helvetica, Arial, sans-serif;
  font-size: 15px; font-weight: 400; line-height: 1.5;
  background: var(--nk-canvas); color: var(--nk-ink);
  -webkit-font-smoothing: antialiased; min-height: 100vh; min-height: 100dvh; overflow-x: hidden;
}
.nk-root[data-nk-theme="dark"] {
  --nk-ink: #f1f5f6; --nk-on-ink: #ffffff; --nk-canvas: #000000; --nk-cloud: #19252d;
  --nk-hairline: #34434b; --nk-hairline-soft: #28363d; --nk-charcoal: #34434b;
  --nk-mute: #9aa8ad; --nk-success: #3d806e; --nk-orange: #ae7f3e;
}
.nk-root[data-nk-theme="light"] {
  --nk-ink: #111111; --nk-on-ink: #ffffff; --nk-canvas: #ffffff; --nk-cloud: #f5f5f5;
  --nk-hairline: #cacacb; --nk-hairline-soft: #e5e5e5; --nk-charcoal: #39393b;
  --nk-mute: #707072;
}
.nk-root *, .nk-root *::before, .nk-root *::after { box-sizing: border-box; }
.nk-root button { font: inherit; color: inherit; cursor: pointer; }
.nk-root { display: flex; flex-direction: column; width: 100%; }

.nk-display { font-family: "Nike Futura ND", "Bebas Neue", Anton, Impact, "Helvetica Neue", sans-serif; font-size: 52px; font-weight: 500; line-height: 0.95; text-transform: uppercase; letter-spacing: 0.02em; }
.nk-h-lg { font-size: 18px; font-weight: 700; line-height: 1.25; }
.nk-body-strong { font-size: 14px; font-weight: 500; line-height: 1.5; }
.nk-caption { font-size: 13px; font-weight: 400; line-height: 1.5; }
.nk-caption-sm { font-size: 12px; font-weight: 500; line-height: 1.4; }
.nk-mute { color: var(--nk-mute); }

.nk-tile { background: var(--nk-cloud); border: 1px solid var(--nk-hairline); padding: 20px; }
.nk-chip { display: inline-flex; align-items: center; gap: 6px; background: var(--nk-cloud); border: 1px solid var(--nk-hairline); border-radius: 30px; padding: 4px 12px; font-size: 12px; font-weight: 500; color: var(--nk-ink); }
.nk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 22px; border-radius: 30px; border: 1px solid var(--nk-hairline); background: var(--nk-cloud); color: var(--nk-ink); font-size: 14px; font-weight: 500; white-space: nowrap; transition: transform .18s var(--nk-ease), opacity .18s ease, background-color .2s ease; }
.nk-btn:hover { opacity: 0.88; }
.nk-btn-primary { background: var(--nk-ink); color: var(--nk-on-ink); border-color: var(--nk-ink); height: 44px; padding: 0 28px; }
.nk-header { display: flex; align-items: center; justify-content: space-between; width: 100%; height: 62px; flex: 0 0 62px; padding: 0 28px;  }
.nk-brand { font-size: 16px; font-weight: 800; letter-spacing: .14em; }
.nk-brand span { color: var(--nk-mute); font-size: 10px; font-weight: 600; letter-spacing: .16em; margin-left: 8px; }
.nk-actions { display: flex; align-items: center; gap: 3px; padding: 4px; background: var(--nk-cloud); border: 1px solid var(--nk-hairline); border-radius: 999px; }
.nk-icon-btn { width: 38px; height: 38px; border-radius: 50%; border: 0; background: transparent; color: var(--nk-ink); display: inline-flex; align-items: center; justify-content: center; transition: background-color .2s ease, color .2s ease; }
.nk-icon-btn:hover, .nk-icon-btn[aria-expanded="true"] { background: var(--nk-hairline); }
.nk-icon-btn:focus-visible, .nk-btn:focus-visible { outline: 2px solid var(--nk-ink); outline-offset: 3px; }
.nk-panel-position { position: absolute; z-index: 5; top: 72px; right: 24px; width: min(360px, calc(100vw - 32px)); padding: 0; }
.nk-panel-position .nk-tile { background: var(--nk-cloud); border-radius: 16px; box-shadow: 0 16px 48px #0008; }
.nk-panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.nk-playfield { display: flex; flex: 1; min-height: 0; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 8px 12px 12px; }
.nk-board-tile { display: flex; align-items: center; justify-content: center; border: 2px solid var(--nk-hairline); }
.nk-board { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.nk-board-row { display: flex; gap: 6px; }
.nk-board-tile { width: 52px; height: 52px; font-size: 26px; font-weight: 700;transform-style: preserve-3d; }

.nk-tile-reveal {
  animation: nk-tile-flip 550ms ease-in-out both;
  transform-origin: center center;
  backface-visibility: hidden;
  will-change: transform;
}

@keyframes nk-tile-flip {
  0% {
    transform: perspective(600px) rotateX(0deg);
    opacity: 1;
  }

  45% {
    transform: perspective(600px) rotateX(90deg);
    opacity: 0.85;
  }

  55% {
    transform: perspective(600px) rotateX(90deg);
    opacity: 0.85;
  }

  100% {
    transform: perspective(600px) rotateX(0deg);
    opacity: 1;
  }
}

.nk-finish { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; max-width: 440px; min-height: 280px; padding: 28px; text-align: center; animation: nk-finish-enter .5s var(--nk-ease) both; }
.nk-finish-kicker { margin: 0 0 14px; color: var(--nk-mute); font-size: 11px; font-weight: 700; letter-spacing: .16em; }
.nk-finish-title { margin: 0; font-size: clamp(28px, 7vw, 38px); line-height: 1.15; font-weight: 700; letter-spacing: -.03em; }
.nk-finish-copy { max-width: 320px; margin: 12px 0 0; color: var(--nk-mute); font-size: 14px; }
.nk-answer { display: inline-flex; align-items: center; gap: 8px; margin-top: 20px; padding: 8px 14px; border: 1px solid var(--nk-hairline); border-radius: 999px; background: var(--nk-cloud); font-size: 12px; }
@keyframes nk-finish-enter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.nk-keyboard { width: 100%; max-width: 500px; display: flex; flex-direction: column; gap: 8px; }
.nk-keyboard-row { display: flex; justify-content: center; gap: 6px; }
.nk-key { display: flex; align-items: center; justify-content: center; width: clamp(27px, 8.3vw, 43px); height: 58px; flex: 0 1 auto; padding: 0; border-radius: 4px; border: 0; font-size: 16px; font-weight: 700; }
.nk-key-action { width: clamp(48px, 12vw, 64px); font-size: 11px; }
.nk-status { display: flex; align-items: center; justify-content: center; }
.nk-toast {
  position: fixed;
  z-index: 20;
  top: 50%;
  left: 50%;
  max-width: calc(100vw - 32px);
  padding: 11px 18px;
  border: 1px solid var(--nk-hairline);
  border-radius: 999px;
  background: var(--nk-cloud);
  color: var(--nk-ink);
  box-shadow: 0 12px 32px #0005;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  pointer-events: none;
  transform: translate(-50%, -50%);
  animation: nk-toast-display 2.6s ease both;
}
@keyframes nk-toast-display {
  0% { opacity: 0; }
  8%, 82% { opacity: 1; }
  100% { opacity: 0; }
}
.nk-rules { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.nk-rule-item { display: flex; align-items: flex-start; gap: 8px; }
.nk-rule-marker { display: inline-block; flex: 0 0 14px; width: 14px; height: 14px; margin-top: 3px; }
.nk-stats-heading { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.nk-settings-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.nk-panel-heading .nk-icon-btn svg { width: 16px; height: 16px; }
.nk-track { height: 6px; background: var(--nk-hairline-soft); overflow: hidden; }
.nk-fill { height: 100%; background: var(--nk-ink); transition: width .4s var(--nk-ease); }
.nk-fill-success { background: var(--nk-success); }

.nk-rise { opacity: 0; animation: nk-rise .5s var(--nk-ease) both; }
@keyframes nk-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .nk-root *, .nk-root *::before, .nk-root *::after { animation: none !important; transition: none !important; }
  .nk-rise { opacity: 1 !important; transform: none !important; }
}
@media (max-width: 480px) {
  .nk-header { height: 58px; flex-basis: 58px; padding: 0 12px; }
  .nk-brand { font-size: 14px; }
  .nk-brand span { display: none; }
  .nk-icon-btn { width: 34px; height: 34px; }
  .nk-panel-position { top: 66px; right: 12px; }
  .nk-playfield { gap: 9px; padding: 8px 6px 12px; }
  .nk-board-tile { width: min(52px, calc((100vw - 66px) / 5)); height: min(52px, calc((100vw - 66px) / 5)); font-size: 23px; }
  .nk-key { height: 54px; }
}
`;

function DailyWordleApp() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme !== "light";
  const nkTheme = isDark ? "dark" : "light";

  const puzzle = useMemo(() => getTodayPuzzle("Asia/Kolkata"), []);
  const storageKey = `wordle_5x6_${puzzle.dateKey}`;

  const [savedGame] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      return {
        rows: Array.isArray(parsed.rows) ? parsed.rows : [],
        gameState: parsed.gameState || "playing",
      };
    } catch (error) {
      console.error("Unable to load saved game.", error);
      return null;
    }
  });
  const [rows, setRows] = useState(() => savedGame?.rows ?? []);
  const [currentGuess, setCurrentGuess] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [gameState, setGameState] = useState(() => savedGame?.gameState ?? "playing");
  const [revealingRowIndex, setRevealingRowIndex] = useState(null);
  const [isValidationPending, setIsValidationPending] = useState(false);
  const validationPendingRef = useRef(false);

  const [activePanel, setActivePanel] = useState(null);

  useEffect(() => {
    if (!/^[a-zA-Z]{5}$/.test(currentGuess) || gameState !== "playing") {
      return undefined;
    }

    validateEnglishWord(currentGuess).catch((error) => {
      console.warn("Dictionary pre-validation failed; it will retry on submit.", error);
    });
    return undefined;
  }, [currentGuess, gameState]);

  useEffect(() => {
    if (!statusMessage) return undefined;

    const timeoutId = window.setTimeout(() => setStatusMessage(""), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [statusMessage]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ rows, gameState }));
    } catch (error) {
      console.error("Unable to save game progress.", error);
    }
  }, [storageKey, rows, gameState]);

  useEffect(() => {
    if (revealingRowIndex === null) return undefined;

    const revealDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1000;
    const timeoutId = window.setTimeout(() => {
      setRevealingRowIndex(null);
    }, revealDuration ? 1200 : 0);

    return () => window.clearTimeout(timeoutId);
  }, [revealingRowIndex]);

  const letterStatuses = useMemo(() => {
    const map = {};
    for (const row of rows) {
      for (const { letter, status } of row) {
        if (!map[letter] || PRIORITY[status] > PRIORITY[map[letter]]) {
          map[letter] = status;
        }
      }
    }
    return map;
  }, [rows]);

  const submitGuess = useCallback(async () => {
    if (validationPendingRef.current) return;

    if (gameState !== "playing") {
      setStatusMessage("Today's puzzle is finished. Come back tomorrow.");
      return;
    }

    if (!new RegExp(`^[a-zA-Z]{${WORD_LENGTH}}$`).test(currentGuess)) {
      setStatusMessage("Enter 5 letters.");
      return;
    }

    validationPendingRef.current = true;
    setIsValidationPending(true);
    setStatusMessage("");

    try {
      const isValidWord = await validateEnglishWord(currentGuess);
      if (!isValidWord) {
        setStatusMessage("Not in word list");
        return;
      }

      const evaluated = evaluateGuess(currentGuess, puzzle.word);
      const nextRows = [...rows, evaluated];
      const isCorrect = currentGuess.toUpperCase() === puzzle.word;

      setRows(nextRows);
      setCurrentGuess("");
      setRevealingRowIndex(nextRows.length - 1);

      if (isCorrect) {
        setGameState("won");
        setStatusMessage(`Solved in ${nextRows.length}/${MAX_GUESSES}!`);
      } else if (nextRows.length >= MAX_GUESSES) {
        setGameState("lost");
        setStatusMessage(`Word was ${puzzle.word}`);
      }
    } catch (error) {
      console.error("Unable to validate the guess with the dictionary API.", error);
      setStatusMessage("Unable to validate word. Please try again.");
    } finally {
      validationPendingRef.current = false;
      setIsValidationPending(false);
    }
  }, [currentGuess, gameState, puzzle.word, rows]);

  const handleKeyPress = useCallback(
    (key) => {
      if (gameState !== "playing" || validationPendingRef.current) return;

      if (key === "BACKSPACE") {
        setStatusMessage("");
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === "ENTER") {
        submitGuess();
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setStatusMessage("");
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess.length, gameState, submitGuess],
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePanel(null);
        return;
      }
      if (activePanel) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Backspace") {
        e.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleKeyPress("ENTER");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, handleKeyPress]);

  const togglePanel = (panelName) => {
    setActivePanel((prev) => (prev === panelName ? null : panelName));
  };

  const attemptsUsed = rows.length;
  const attemptsPercent = Math.round((attemptsUsed / MAX_GUESSES) * 100);
  const isLockedForToday = gameState !== "playing";
  const showCompletion = isLockedForToday && revealingRowIndex === null;
  const praise = {
    1: "Extraordinary!",
    2: "Exceptional!",
    3: "Brilliant!",
    4: "Excellent work!",
    5: "Well played!",
    6: "You made it!",
  }[attemptsUsed] || "Well played!";

  return (
    <div className="nk-root relative flex flex-col bg-[#000000]" data-nk-theme={nkTheme}>
      <style>{NIKE_CSS}</style>

      <header className="nk-header w-full flex items-center justify-between">
        <div className="nk-brand" aria-label="Wordle Daily">
          WORDLE<span>DAILY</span>
        </div>

        <nav className="nk-actions" aria-label="Game actions">
          <button
            type="button"
            onClick={() => togglePanel("hint")}
            className="nk-icon-btn"
            aria-label="Hint"
            aria-expanded={activePanel === "hint"}
            title="Today's Hint"
          >
            <Lightbulb className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => togglePanel("stats")}
            className="nk-icon-btn"
            aria-label="Daily Progress"
            aria-expanded={activePanel === "stats"}
            title="Daily Progress"
          >
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => togglePanel("rules")}
            className="nk-icon-btn"
            aria-label="How to play"
            aria-expanded={activePanel === "rules"}
            title="How to Play"
          >
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => togglePanel("settings")}
            className="nk-icon-btn"
            aria-label="Settings"
            aria-expanded={activePanel === "settings"}
            title="Settings"
          >
            <Settings className="w-5 h-5" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {activePanel && (
        <div className="nk-panel-position nk-rise">
          <div className="nk-tile relative">
            <div className="nk-panel-heading">
              <span className="nk-h-lg uppercase tracking-wide">
                {activePanel === "hint" && "Today's Hint"}
                {activePanel === "rules" && "How to Play"}
                {activePanel === "stats" && `Day #${puzzle.dayNumber + 1} · ${puzzle.dateKey}`}
                {activePanel === "settings" && "Settings"}
              </span>
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                className="nk-icon-btn"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {activePanel === "hint" && (
              <p className="nk-body-strong font-normal">{puzzle.hint}</p>
            )}

            {activePanel === "rules" && (
              <ul className="nk-rules nk-caption">
                <li>
                  Guess the <strong>5-letter</strong> word in <strong>6 tries</strong>.
                </li>
                <li className="nk-rule-item">
                  <span className="nk-rule-marker" style={{ backgroundColor: "var(--nk-success)" }} />
                  <span><strong>Green:</strong> Letter is in the word and right spot.</span>
                </li>
                <li className="nk-rule-item">
                  <span className="nk-rule-marker" style={{ backgroundColor: "var(--nk-orange)" }} />
                  <span><strong>Orange:</strong> Letter is in the word, wrong spot.</span>
                </li>
                <li className="nk-rule-item">
                  <span className="nk-rule-marker" style={{ backgroundColor: "var(--nk-charcoal)" }} />
                  <span><strong>Grey:</strong> Letter is not in today&apos;s word.</span>
                </li>
                <li>One unique word per day—no login required.</li>
              </ul>
            )}

            {activePanel === "stats" && (
              <div>
                <div className="nk-stats-heading nk-caption font-mono tabular-nums">
                  <span>GUESSES USED</span>
                  <span>{attemptsUsed}/{MAX_GUESSES}</span>
                </div>
                <div className="nk-track mb-3">
                  <div
                    className={`nk-fill ${gameState === "won" ? "nk-fill-success" : ""}`}
                    style={{ width: `${attemptsPercent}%` }}
                  />
                </div>
                <p className="nk-caption nk-mute">
                  {gameState === "won"
                    ? `Solved in ${attemptsUsed}/${MAX_GUESSES} tries.`
                    : gameState === "lost"
                      ? `Out of tries. Word was ${puzzle.word}.`
                      : "One daily word per calendar day."}
                </p>
              </div>
            )}

            {activePanel === "settings" && (
              <div className="nk-settings-row">
                <div>
                  <div className="nk-body-strong">Theme</div>
                  <div className="nk-caption-sm nk-mute">
                    Current: {isDark ? "Dark" : "Light"}
                  </div>
                </div>
                <button type="button" onClick={toggleTheme} className="nk-btn">
                  Switch to {isDark ? "Light" : "Dark"}
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      <main className="nk-playfield flex flex-col items-center justify-center">
        {statusMessage && !showCompletion && (
          <div className="nk-toast" role="status" aria-live="polite">
            {statusMessage}
          </div>
        )}
        {showCompletion ? (
          <section className="nk-finish" aria-live="polite">
            <p className="nk-finish-kicker">DAILY PUZZLE COMPLETE</p>
            <h1 className="nk-finish-title">
              {gameState === "won" ? praise : "Nice try!"}
            </h1>
            <p className="nk-finish-copy">
              Thanks for playing today. Come back tomorrow for a fresh word.
            </p>
            {gameState === "lost" && (
              <p className="nk-answer">
                <span className="nk-mute">Today's word</span>
                <strong>{puzzle.word}</strong>
              </p>
            )}
          </section>
        ) : (
          <>
            {isLockedForToday && (
              <div className="nk-status" aria-live="polite">
                <div className="nk-chip font-mono">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  {gameState === "won"
                    ? "Completed for today"
                    : `Today's word: ${puzzle.word}`}
                </div>
              </div>
            )}

            <Board
              rows={rows}
              currentGuess={currentGuess}
              currentRowIndex={rows.length}
              revealingRowIndex={revealingRowIndex}
              isDark={isDark}
            />

            <Keyboard
              letterStatuses={letterStatuses}
              onKeyPress={handleKeyPress}
              disabled={isLockedForToday || isValidationPending}
              isDark={isDark}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DailyWordleApp />
    </ThemeProvider>
  );
}
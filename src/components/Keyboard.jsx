import { Delete } from "lucide-react";

const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

function getKeyStyle(status, isDark) {
  if (status === "green") {
    return {
      backgroundColor: "#3d806e",
      borderColor: "#3d806e",
      color: "#ffffff",
    };
  }
  if (status === "orange") {
    return {
      backgroundColor: "#ae7f3e",
      borderColor: "#ae7f3e",
      color: "#ffffff",
    };
  }
  if (status === "grey") {
    return {
      backgroundColor: isDark ? "#34434b" : "#d4d4d6",
      borderColor: isDark ? "#34434b" : "#d4d4d6",
      color: isDark ? "#a4afb3" : "#707072",
    };
  }
  return {
    backgroundColor: isDark ? "#71838a" : "#e5e5e5",
    borderColor: isDark ? "#71838a" : "#cacacb",
    color: isDark ? "#ffffff" : "#111111",
  };
}

export default function Keyboard({ letterStatuses, onKeyPress, disabled, isDark }) {
  return (
    <div className="nk-keyboard select-none">
      {KEY_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="nk-keyboard-row">
          {row.map((key) => {
            const isAction = key === "ENTER" || key === "BACKSPACE";
            const status = letterStatuses[key];

            return (
              <button
                key={key}
                type="button"
                disabled={disabled}
                onClick={() => onKeyPress(key)}
                aria-label={key}
                style={{
                  ...getKeyStyle(status, isDark),
                }}
                className={`nk-key flex items-center justify-center uppercase transition-colors disabled:opacity-40 disabled:cursor-not-allowed${isAction ? " nk-key-action" : ""}`}
              >
                {key === "BACKSPACE" ? (
                  <Delete className="w-5 h-5" aria-hidden="true" />
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
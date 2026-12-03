import { MAX_GUESSES, WORD_LENGTH } from "../utils/wordleDaily";

const TILE_STATUS = {
  green: {
    backgroundColor: "#3d806e",
    borderColor: "#3d806e",
    color: "#ffffff",
  },
  orange: {
    backgroundColor: "#ae7f3e",
    borderColor: "#ae7f3e",
    color: "#ffffff",
  },
  grey: {
    backgroundColor: "#34434b",
    borderColor: "#34434b",
    color: "#ffffff",
  },
};

export default function Board({
  rows,
  currentGuess,
  currentRowIndex,
  revealingRowIndex,
  isDark,
}) {
  return (
    <div
      className="nk-board"
      role="grid"
      aria-label="6 by 5 Wordle Board"
    >
      {Array.from({ length: MAX_GUESSES }).map((_, rowIdx) => {
        const submittedRow = rows[rowIdx];
        const isCurrentRow = rowIdx === currentRowIndex && !submittedRow;

        return (
          <div key={rowIdx} className="nk-board-row" role="row">
            {Array.from({ length: WORD_LENGTH }).map((__, colIdx) => {
              let letter = "";
              let tileStyle = {
                backgroundColor: "transparent",
                borderColor: isDark ? "#34434b" : "#cacacb",
                color: isDark ? "#ffffff" : "#111111",
              };

              if (submittedRow) {
                letter = submittedRow[colIdx]?.letter || "";
                const status = submittedRow[colIdx]?.status || "grey";
                tileStyle = TILE_STATUS[status] || TILE_STATUS.grey;
              } else if (isCurrentRow) {
                letter = currentGuess[colIdx] || "";
                if (letter) {
                  tileStyle = {
                    backgroundColor: "transparent",
                    borderColor: isDark ? "#71838a" : "#111111",
                    color: isDark ? "#ffffff" : "#111111",
                  };
                }
              }

              const isRevealing = rowIdx === revealingRowIndex && submittedRow;

              return (
                <div
                  key={colIdx}
                  role="gridcell"
                  style={{
                    ...tileStyle,
                    ...(isRevealing
                      ? { animationDelay: `${colIdx * 110}ms` }
                      : {}),
                  }}
                  className={`nk-board-tile border flex items-center justify-center uppercase select-none transition-colors duration-150${isRevealing ? " nk-tile-reveal" : ""}`}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
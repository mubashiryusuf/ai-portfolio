/** Splits text into masked words that rise into place when scrolled into view (see motion-effects.ts). */
export function SplitWords({ text }: { text: string }) {
  return (
    <span data-split>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="split-word">
            <span>{word}</span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

"use client";

const SUIT_SYMBOLS: Record<string, string> = {
  S: "♠",
  H: "♥",
  D: "♦",
  C: "♣",
};

const RED_SUITS = new Set(["H", "D"]);

interface PlayingCardProps {
  code: string; // e.g. "AS", "10H", "KD"
  large?: boolean;
  mini?: boolean;
}

export default function PlayingCard({ code, large = false, mini = false }: PlayingCardProps) {
  const suit = code.slice(-1).toUpperCase();
  const rank = code.slice(0, -1).toUpperCase();
  const symbol = SUIT_SYMBOLS[suit] ?? suit;
  const isRed = RED_SUITS.has(suit);

  const color = isRed ? "text-red-600" : "text-gray-900";

  if (mini) {
    return (
      <div
        className="w-9 h-12 bg-white rounded border border-gray-200 shadow-sm flex flex-col justify-between p-0.5 select-none relative"
        style={{ fontFamily: "Georgia, serif" }}
      >
        <div className={`flex flex-col items-center leading-none ${color}`}>
          <span className="text-xs font-bold leading-none">{rank}</span>
          <span className="text-xs leading-none">{symbol}</span>
        </div>
        <div className={`absolute inset-0 flex items-center justify-center ${color}`}>
          <span className="text-base leading-none">{symbol}</span>
        </div>
        <div className={`flex flex-col items-center leading-none self-end rotate-180 ${color}`}>
          <span className="text-xs font-bold leading-none">{rank}</span>
          <span className="text-xs leading-none">{symbol}</span>
        </div>
      </div>
    );
  }

  if (large) {
    return (
      <div
        className="w-40 h-56 bg-white rounded-2xl border-2 border-gray-200 shadow-xl flex flex-col justify-between p-3 select-none relative"
        style={{ fontFamily: "Georgia, serif" }}
      >
        {/* Top-left corner */}
        <div className={`flex flex-col items-center leading-none ${color}`}>
          <span className="text-2xl font-bold leading-none">{rank}</span>
          <span className="text-xl leading-none">{symbol}</span>
        </div>

        {/* Center suit */}
        <div className={`absolute inset-0 flex items-center justify-center ${color}`}>
          <span className="text-6xl leading-none">{symbol}</span>
        </div>

        {/* Bottom-right corner (rotated 180°) */}
        <div className={`flex flex-col items-center leading-none self-end rotate-180 ${color}`}>
          <span className="text-2xl font-bold leading-none">{rank}</span>
          <span className="text-xl leading-none">{symbol}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-20 h-28 bg-white rounded-xl border-2 border-gray-200 shadow-md flex flex-col justify-between p-2 select-none relative"
      style={{ fontFamily: "Georgia, serif" }}
    >
      {/* Top-left corner */}
      <div className={`flex flex-col items-center leading-none ${color}`}>
        <span className="text-base font-bold leading-none">{rank}</span>
        <span className="text-sm leading-none">{symbol}</span>
      </div>

      {/* Center suit */}
      <div className={`absolute inset-0 flex items-center justify-center ${color}`}>
        <span className="text-3xl leading-none">{symbol}</span>
      </div>

      {/* Bottom-right corner (rotated 180°) */}
      <div className={`flex flex-col items-center leading-none self-end rotate-180 ${color}`}>
        <span className="text-base font-bold leading-none">{rank}</span>
        <span className="text-sm leading-none">{symbol}</span>
      </div>
    </div>
  );
}

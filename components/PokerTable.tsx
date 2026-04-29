export default function PokerTable() {
  const seats = [
    "BTN", "SB", "BB", "UTG", "UTG+1", "MP", "HJ", "CO"
  ];

  return (
    <div className="relative mx-auto h-[320px] max-w-[520px] rounded-full bg-green-700 border-[18px] border-red-900 shadow-2xl">
      <div className="absolute inset-16 rounded-full border border-white/20 flex items-center justify-center">
        <p className="font-black text-xl">POSITIONS</p>
      </div>

      {seats.map((seat, i) => {
        const angle = (i / seats.length) * Math.PI * 2;
        const x = 50 + Math.cos(angle) * 43;
        const y = 50 + Math.sin(angle) * 43;

        return (
          <div
            key={seat}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-black text-white border border-white/30 w-16 h-16 flex items-center justify-center font-bold text-sm"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {seat}
          </div>
        );
      })}
    </div>
  );
}
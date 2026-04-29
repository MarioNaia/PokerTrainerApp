import NavCard from "@/components/NavCard";

export default function Home() {
  return (
    <main className="min-h-screen p-5 md:p-10 bg-gradient-to-br from-green-950 via-green-900 to-black">
      <section className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-black/40 p-8 border border-white/10 mb-8">
          <p className="text-red-300 font-bold">Poker Trainer</p>
          <h1 className="text-5xl font-black mt-2">Train smarter. Play better.</h1>
          <p className="text-white/70 mt-4 max-w-2xl">
            Learn hand rankings, table positions, preflop ranges, GTO basics, and practice with infinite quizzes.
          </p>
        </div>

        <div className="card-grid">
          <NavCard title="Hand Rankings" description="Learn poker hand strength." href="/hand-rankings" emoji="🃏" />
          <NavCard title="Positions" description="Understand table positions." href="/positions" emoji="🎯" />
          <NavCard title="Preflop" description="Opening ranges by position." href="/preflop" emoji="📊" />
          <NavCard title="Quiz" description="Infinite poker questions." href="/quiz" emoji="⚡" />
        </div>
      </section>
    </main>
  );
}
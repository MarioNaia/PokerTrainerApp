import PageHeader from "@/components/PageHeader";
import PokerTable from "@/components/PokerTable";
import QuizCard from "@/components/QuizCard";
import { questions } from "@/data/questions";

export default function PositionsPage() {
  return (
    <main className="min-h-screen p-5 md:p-10 bg-green-950">
      <section className="max-w-5xl mx-auto">
        <PageHeader
          title="Table Positions"
          subtitle="Position is one of the biggest advantages in poker."
        />

        <PokerTable />

        <div className="grid md:grid-cols-3 gap-4 my-8">
          {["UTG: tightest", "CO: aggressive", "BTN: strongest position", "SB: difficult", "BB: defends often", "MP: medium range"].map((text) => (
            <div key={text} className="rounded-2xl bg-white/10 p-4 border border-white/10">
              {text}
            </div>
          ))}
        </div>

        <QuizCard questions={questions} />
      </section>
    </main>
  );
}
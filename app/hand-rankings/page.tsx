import PageHeader from "@/components/PageHeader";
import QuizCard from "@/components/QuizCard";
import { handRankings } from "@/data/handRankings";
import { questions } from "@/data/questions";

export default function HandRankingsPage() {
  return (
    <main className="min-h-screen p-5 md:p-10 bg-green-950">
      <section className="max-w-5xl mx-auto">
        <PageHeader
          title="Hand Rankings"
          subtitle="From royal flush down to high card."
        />

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {handRankings.map((hand, index) => (
            <div key={hand.name} className="rounded-3xl bg-white text-black p-5">
              <p className="text-red-600 font-black">#{index + 1}</p>
              <h2 className="text-2xl font-black">{hand.name}</h2>
              <p className="text-gray-600 mt-2">{hand.example}</p>
            </div>
          ))}
        </div>

        <QuizCard questions={questions} />
      </section>
    </main>
  );
}
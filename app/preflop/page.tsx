import PageHeader from "@/components/PageHeader";
import QuizCard from "@/components/QuizCard";
import { preflopRanges } from "@/data/preflopRanges";
import { questions } from "@/data/questions";

export default function PreflopPage() {
  return (
    <main className="min-h-screen p-5 md:p-10 bg-green-950">
      <section className="max-w-5xl mx-auto">
        <PageHeader
          title="Preflop Trainer"
          subtitle="Basic opening ranges by position."
        />

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {preflopRanges.map((range) => (
            <div key={range.position} className="rounded-3xl bg-white text-black p-5">
              <h2 className="text-3xl font-black">{range.position}</h2>
              <p className="text-red-600 font-bold">{range.style}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {range.hands.map((hand) => (
                  <span key={hand} className="rounded-xl bg-green-100 px-3 py-2 text-sm font-bold">
                    {hand}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <QuizCard questions={questions} />
      </section>
    </main>
  );
}
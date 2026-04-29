import PageHeader from "@/components/PageHeader";
import QuizCard from "@/components/QuizCard";
import { questions } from "@/data/questions";

export default function QuizPage() {
  return (
    <main className="min-h-screen p-5 md:p-10 bg-green-950">
      <section className="max-w-3xl mx-auto">
        <PageHeader
          title="Infinite Quiz"
          subtitle="Practice poker theory one question at a time."
        />

        <QuizCard questions={questions} />
      </section>
    </main>
  );
}
"use client";

import { useState } from "react";

type Question = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export default function QuizCard({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const q = questions[index];
  const isCorrect = selected === q.answer;

  function nextQuestion() {
    setSelected(null);
    setIndex(Math.floor(Math.random() * questions.length));
  }

  return (
    <div className="rounded-3xl bg-white text-black p-6 shadow-xl">
      <p className="text-sm font-bold text-green-700 mb-2">Infinite Quiz</p>
      <h2 className="text-2xl font-black mb-5">{q.question}</h2>

      <div className="grid gap-3">
        {q.options.map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className="rounded-2xl border p-4 text-left font-bold hover:bg-green-100"
          >
            {option}
          </button>
        ))}
      </div>

      {selected && (
        <div className="mt-5">
          <p className={isCorrect ? "text-green-700 font-bold" : "text-red-700 font-bold"}>
            {isCorrect ? "Correct!" : "Wrong."}
          </p>
          <p className="text-sm mt-2">{q.explanation}</p>
          <button
            onClick={nextQuestion}
            className="mt-4 rounded-2xl bg-red-600 text-white px-5 py-3 font-bold"
          >
            Next question
          </button>
        </div>
      )}
    </div>
  );
}
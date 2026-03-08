interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
}

const SUGGESTED = [
  "Why did ROAS dip this week?",
  "What campaigns should get more budget now?",
  "Which news trend is hurting conversions?",
];

export function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {SUGGESTED.map((question) => (
        <button key={question} onClick={() => onSelect(question)}>
          {question}
        </button>
      ))}
    </div>
  );
}

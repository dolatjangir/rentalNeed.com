const questions = [
  {
    question: "How do I search by locality?",
    answer:
      "Enter a Jaipur locality in the search form, choose your property type and budget, then select Search rentals. You can also select an area under Popular localities.",
  },
  {
    question: "Can I save a rental?",
    answer:
      "Yes. Select the bookmark on a featured rental to save it in this browser. Select the bookmark again to remove it.",
  },
  {
    question: "How do I list my property?",
    answer:
      "Select Post a property in the header or in the owner banner above to open the property listing page.",
  },
] as const;

export default function RentalQuestions() {
  return (
    <section
      id="rental-questions"
      aria-labelledby="rental-questions-title"
      className="scroll-mt-20 bg-canvas text-ink"
    >
      <div className="page-shell pb-8 lg:pb-10">
        <h2
          id="rental-questions-title"
          className="mb-3 font-display text-section font-bold"
        >
          Rental questions
        </h2>

        <div className="space-y-1.5">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              name="rentalneed-home-faq"
              className="group rounded-card border border-line bg-canvas"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-card px-4 py-2.5 font-sans text-base leading-snug font-semibold hover:bg-surface sm:px-5 lg:text-lg [&::-webkit-details-marker]:hidden">
                <span>{question}</span>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform"
                >
                  <path d="m4.5 7.5 5.5 5 5.5-5" />
                </svg>
              </summary>

              <p className="max-w-[80ch] px-4 pt-1 pb-4 text-sm leading-relaxed text-muted sm:px-5 sm:text-base">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
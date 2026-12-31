// "How it goes": the path every piece of work takes, drawn in HTML/CSS.
const steps = [
  { label: "issue", text: "You, or Home, write down what's wanted." },
  { label: "run", text: "An agent takes it, in a box of its own." },
  { label: "pull request", text: "The run opens a PR with its work." },
  { label: "review", text: "Home reviews it first, then you do." },
  { label: "merge", text: "You merge it, like any other PR." },
];

export function WorkFlow() {
  return (
    <figure className="mt-8">
      <ol className="grid grid-cols-1 border border-border bg-card font-mono text-[0.75rem] leading-[1.5] sm:grid-cols-5">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="relative border-border p-3 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-r"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-semibold text-foreground">
                {step.label}
              </span>
              <span aria-hidden="true" className="text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-2 text-muted-foreground">{step.text}</p>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute z-10 bg-card px-1 leading-none text-brand max-sm:-bottom-[0.45rem] max-sm:left-1/2 max-sm:-translate-x-1/2 sm:-right-[0.55rem] sm:top-1/2 sm:-translate-y-1/2"
              >
                <span className="sm:hidden">&darr;</span>
                <span className="max-sm:hidden">&rarr;</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <RunMockup />
      <figcaption className="mt-3 font-mono text-[0.7rem] text-muted-foreground">
        Issue to merge. Every step is a place you can look in on, and the merge
        is always yours.
      </figcaption>
    </figure>
  );
}

// A small, made-up example of one issue on its way through.
const log = [
  { step: "issue", detail: "Add CSV export to the reports page" },
  { step: "run", detail: "box started, branch add-csv-export" },
  { step: "pull request", detail: "opened, 4 files changed" },
  { step: "review", detail: "Home: one change asked for, then approved" },
  { step: "merge", detail: "waiting for you" },
];

function RunMockup() {
  return (
    <div
      aria-hidden="true"
      className="mt-4 border border-border bg-card font-mono text-[0.7rem] leading-[1.6]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-3 py-1.5 text-muted-foreground">
        <span>example</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 bg-brand" />
          ready to merge
        </span>
      </div>
      <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 sm:grid-cols-[7.5rem_1fr] px-3 py-2">
        {log.map((row, i) => (
          <div key={row.step} className="contents">
            <dt
              className={
                i === log.length - 1 ? "text-brand" : "text-muted-foreground"
              }
            >
              {row.step}
            </dt>
            <dd className="text-foreground">{row.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

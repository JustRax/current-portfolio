import type { ContributionData, ContributionDay } from "@/types";

const LEVEL_CLASSES: Record<ContributionDay["level"], string> = {
  0: "bg-base-300",
  1: "bg-primary/25",
  2: "bg-primary/45",
  3: "bg-primary/70",
  4: "bg-primary",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Groups days into week columns (Sunday first), padding the first week so rows line up. */
function toWeeks(days: ContributionDay[]): Array<Array<ContributionDay | null>> {
  const weeks: Array<Array<ContributionDay | null>> = [];
  let current: Array<ContributionDay | null> = [];

  days.forEach((day, index) => {
    if (index === 0) {
      const offset = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      current = Array.from({ length: offset }, () => null);
    }
    current.push(day);
    if (current.length === 7) {
      weeks.push(current);
      current = [];
    }
  });

  if (current.length > 0) weeks.push(current);
  return weeks;
}

function monthLabels(weeks: Array<Array<ContributionDay | null>>) {
  const labels: Array<{ column: number; text: string }> = [];
  let lastMonth = -1;
  let lastColumn = -10;

  weeks.forEach((week, column) => {
    const first = week.find((day): day is ContributionDay => day !== null);
    if (!first) return;
    const month = new Date(`${first.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth && column - lastColumn >= 3) {
      labels.push({ column: column + 1, text: MONTHS[month] });
      lastColumn = column;
    }
    lastMonth = month;
  });

  return labels;
}

export function ContributionCalendar({ data }: { data: ContributionData }) {
  const weeks = toWeeks(data.days);
  const labels = monthLabels(weeks);
  const columns = `repeat(${weeks.length}, minmax(0, 1fr))`;

  return (
    <figure>
      {/* Focusable scroll region so keyboard users can reach the whole calendar on small screens. */}
      <div
        tabIndex={0}
        role="group"
        aria-label="GitHub contribution calendar, scrollable"
        className="rounded-box border-base-300 overflow-x-auto border p-3 sm:p-4"
      >
        <div className="max-w-5xl min-w-[48rem]">
          <div
            aria-hidden="true"
            className="text-base-content/70 mb-2 grid w-full gap-[3px] font-mono text-[10px]"
            style={{ gridTemplateColumns: columns }}
          >
            {labels.map((label) => (
              <span
                key={`${label.column}-${label.text}`}
                className="whitespace-nowrap"
                style={{ gridColumnStart: label.column }}
              >
                {label.text}
              </span>
            ))}
          </div>

          <div
            role="img"
            aria-label={`${data.total} contributions on GitHub in the last year`}
            className="grid w-full grid-flow-col grid-rows-7 gap-[3px]"
            style={{ gridTemplateColumns: columns }}
          >
            {weeks.flatMap((week, weekIndex) =>
              week.map((day, dayIndex) =>
                day ? (
                  <span
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                    className={`aspect-square w-full rounded-[2px] ${LEVEL_CLASSES[day.level]}`}
                  />
                ) : (
                  <span key={`pad-${weekIndex}-${dayIndex}`} className="aspect-square w-full" />
                ),
              ),
            )}
          </div>
        </div>
      </div>

      <figcaption className="text-base-content/75 mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>{data.total.toLocaleString("en-US")} contributions in the last year</span>
        <span aria-hidden="true" className="flex items-center gap-1.5 text-xs">
          Less
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span key={level} className={`size-3 rounded-[2px] ${LEVEL_CLASSES[level]}`} />
          ))}
          More
        </span>
      </figcaption>
    </figure>
  );
}

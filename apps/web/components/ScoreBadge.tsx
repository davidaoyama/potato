interface ScoreBadgeProps {
  score: number | null;
  className?: string;
}

export default function ScoreBadge({ score, className = "" }: ScoreBadgeProps) {
  if (score === null) {
    return (
      <span
        className={`inline-block rounded px-2 py-0.5 text-xs font-semibold bg-neutral-200 text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400 ${className}`}
      >
        N/A
      </span>
    );
  }

  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-semibold bg-potato text-white ${className}`}
    >
      ★ {score.toFixed(1)}
    </span>
  );
}

interface GenreBadgeProps {
  name: string;
}

export default function GenreBadge({ name }: GenreBadgeProps) {
  return (
    <span className="inline-block rounded-full border border-neutral-300 dark:border-neutral-600 px-2.5 py-0.5 text-xs text-neutral-600 dark:text-neutral-400">
      {name}
    </span>
  );
}

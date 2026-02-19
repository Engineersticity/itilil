interface Props {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  className = "",
}: Props) {
  return (
    <div className={`mb-12 text-center ${className}`}>
      <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
        {label}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

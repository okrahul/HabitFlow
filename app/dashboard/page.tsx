import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Dashboard
        </h1>

        <button
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          disabled
        >
          + Create Habit
        </button>
      </div>

      {/* Habit Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Book Reading */}
        <HabitCard
          title="Book Reading"
          description="Track your daily reading progress"
          progress={60}
          actionLabel="Go to Books"
          href="/books"
        />

        {/* Gym */}
        <HabitCard
          title="Gym"
          description="Monitor your workout consistency"
          progress={40}
          actionLabel="View Gym Habit"
          href="#"
          disabled
        />

        {/* Journal */}
        <HabitCard
          title="Journal Writing"
          description="Build a daily writing habit"
          progress={75}
          actionLabel="View Journal"
          href="#"
          disabled
        />
      </div>
    </div>
  );
}

/* ---------------- Habit Card ---------------- */

type HabitCardProps = {
  title: string;
  description: string;
  progress: number;
  actionLabel: string;
  href: string;
  disabled?: boolean;
};

function HabitCard({
  title,
  description,
  progress,
  actionLabel,
  href,
  disabled,
}: HabitCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border">
      <h2 className="text-lg font-medium text-gray-900 mb-1">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mb-4">
        {description}
      </p>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="h-2 w-full rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-black"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Action */}
      {disabled ? (
        <button
          disabled
          className="w-full rounded-lg border px-3 py-2 text-sm text-gray-400 cursor-not-allowed"
        >
          Coming Soon
        </button>
      ) : (
        <Link
          href={href}
          className="block w-full text-center rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

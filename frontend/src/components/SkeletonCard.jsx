export default function SkeletonCard() {
  return (
    <div className="card p-5 space-y-4">
      <div className="flex justify-between">
        <div className="skeleton h-6 w-16 rounded-lg" />
        <div className="skeleton h-4 w-10 rounded" />
      </div>
      <div className="skeleton h-12 w-full rounded-lg" />
      <div className="space-y-2">
        <div className="skeleton h-2 w-full rounded-full" />
        <div className="skeleton h-2 w-full rounded-full" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-10 flex-1 rounded-xl" />
        <div className="skeleton h-10 flex-1 rounded-xl" />
      </div>
    </div>
  );
}

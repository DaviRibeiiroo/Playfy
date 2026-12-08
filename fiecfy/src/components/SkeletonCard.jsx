export default function SkeletonCard() {
  return (
    <div className="p-3 rounded-2xl bg-raised animate-pulse">
      <div className="w-full aspect-square rounded-md bg-hover mb-3" />
      <div className="h-4 w-3/4 rounded bg-hover mb-2" />
      <div className="h-3 w-1/2 rounded bg-hover" />
    </div>
  );
}
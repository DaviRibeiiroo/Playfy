export default function SkeletonCard() {
  return (
    <div className="w-48 p-3 rounded-md bg-zinc-800/60 animate-pulse">
      <div className="w-full aspect-square rounded-md bg-zinc-700 mb-3" />
      <div className="h-4 w-3/4 rounded bg-zinc-700 mb-2" />
      <div className="h-3 w-1/2 rounded bg-zinc-700" />
    </div>
  );
}
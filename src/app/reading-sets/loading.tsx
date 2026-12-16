export default function ReadingSetsLoading() {
  return (
    <main className="pb-24">
      <div className="tpl-reference pt-16">
        <div className="mb-10 space-y-3">
          <div className="h-4 w-20 animate-pulse rounded bg-surface-3" />
          <div className="h-10 w-48 animate-pulse rounded bg-surface-3" />
          <div className="h-5 w-full max-w-96 animate-pulse rounded bg-surface-3" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="archron-card p-6 space-y-3">
              <div className="h-6 w-48 animate-pulse rounded bg-surface-3" />
              <div className="h-4 w-full animate-pulse rounded bg-surface-3" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-surface-3" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

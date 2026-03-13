const Loader = ({ variant = "spinner", count = 6 }) => {
  if (variant === "cards") {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card"
          >
            <div className="h-52 animate-pulse bg-slate-100" />
            <div className="space-y-4 p-5">
              <div className="h-4 w-24 animate-pulse rounded-full bg-slate-100" />
              <div className="h-6 w-2/3 animate-pulse rounded-full bg-slate-100" />
              <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
              <div className="h-11 animate-pulse rounded-full bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4 shadow-card"
          >
            <div className="h-20 w-20 animate-pulse rounded-2xl bg-slate-100" />
            <div className="flex-1 space-y-3">
              <div className="h-4 w-32 animate-pulse rounded-full bg-slate-100" />
              <div className="h-4 w-24 animate-pulse rounded-full bg-slate-100" />
            </div>
            <div className="h-10 w-24 animate-pulse rounded-full bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
    </div>
  );
};

export default Loader;

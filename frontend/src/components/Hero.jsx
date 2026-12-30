export default function Hero({ onPlanTrip, onViewSaved }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 px-6 py-14 text-white sm:px-10 md:py-20">
      <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-indigo-200">
        AI-Powered Travel Planning
      </p>
      <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
        Plan Smarter Trips with AI
      </h1>
      <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
        Create, organize, and manage personalized day-wise itineraries and travel
        budgets in one place.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={onPlanTrip}
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          Plan a Trip
        </button>
        <button
          onClick={onViewSaved}
          className="rounded-lg border border-white/30 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          View Saved Trips
        </button>
      </div>
    </section>
  )
}

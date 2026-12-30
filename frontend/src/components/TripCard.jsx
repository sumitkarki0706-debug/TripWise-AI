export default function TripCard({ title, meta, budget, status, onOpen }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          {status && (
            <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              {status}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-slate-600">{meta}</p>
        {budget && (
          <p className="mt-3 text-sm font-medium text-slate-800">{budget}</p>
        )}
      </div>

      {onOpen && (
        <div className="mt-5 flex gap-2">
          <button
            onClick={onOpen}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Open
          </button>
        </div>
      )}
    </article>
  )
}

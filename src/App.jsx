import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/60 backdrop-blur">
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Tailwind Ready
          </p>
          <h1 className="text-3xl font-semibold text-white">Vite + React + Tailwind</h1>
          <p className="text-slate-300">Edit src/App.jsx and start building your UI.</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-950/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Counter</p>
              <p className="text-4xl font-semibold text-white">{count}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCount((value) => value + 1)}
                className="rounded-lg bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                Increment
              </button>
              <button
                type="button"
                onClick={() => setCount(0)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
              >
                Reset
              </button>
            </div>
          </div>
          <div className="rounded-lg border border-dashed border-slate-800 bg-slate-900/40 p-4 text-left text-sm text-slate-300">
            Tailwind classes are now available. Try adding your own components or utility classes
            to see changes instantly.
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

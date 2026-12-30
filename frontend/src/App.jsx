import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TripCard from './components/TripCard'
import Footer from './components/Footer'

const MVP_FEATURES = [
  {
    title: '1. Trip Setup',
    meta: 'Destination, travel dates, travelers, and preference tags.',
    status: 'MVP',
  },
  {
    title: '2. AI Itinerary Generator',
    meta: 'Day-wise travel plans powered by Google Gemini API.',
    status: 'MVP',
  },
  {
    title: '3. Budget Planner',
    meta: 'Set spending caps and track Travel, Stay, Food & Activities.',
    status: 'MVP',
  },
  {
    title: '4. Saved Trips',
    meta: 'View, edit, and manage saved itineraries anytime.',
    status: 'MVP',
  },
]

const SAMPLE_TRIPS = [
  {
    title: 'Mussoorie Weekend',
    meta: '3 Days • 2 Travelers',
    budget: 'Budget: INR 12,000',
    status: 'Saved',
  },
  {
    title: 'Rishikesh Retreat',
    meta: '2 Days • 4 Travelers',
    budget: 'Budget: INR 15,000',
    status: 'Draft',
  },
  {
    title: 'Nainital Family Trip',
    meta: '4 Days • 3 Travelers',
    budget: 'Budget: INR 24,000',
    status: 'Saved',
  },
]

export default function App() {
  const [activeView, setActiveView] = useState('home')

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar activeView={activeView} onNavigate={setActiveView} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {activeView === 'home' && (
          <div className="space-y-10">
            <Hero
              onPlanTrip={() => setActiveView('setup')}
              onViewSaved={() => setActiveView('saved')}
            />
            <section>
              <h2 className="mb-4 text-xl font-bold text-slate-900">
                Core MVP Features
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MVP_FEATURES.map((item) => (
                  <TripCard
                    key={item.title}
                    title={item.title}
                    meta={item.meta}
                    status={item.status}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {activeView === 'setup' && (
          <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-2xl font-bold">Set Up Your Trip</h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your basic details to generate a day-wise draft.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dehradun, Mussoorie, Goa"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Start Date
                  </label>
                  <input
                    type="date"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    End Date
                  </label>
                  <input
                    type="date"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Travelers
                  </label>
                  <input
                    type="number"
                    min="1"
                    defaultValue="2"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Budget Limit (INR)
                  </label>
                  <input
                    type="number"
                    defaultValue="15000"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                onClick={() => setActiveView('itinerary')}
                className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Generate AI Itinerary
              </button>
            </div>
          </section>
        )}

        {activeView === 'itinerary' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">AI Itinerary Generator</h2>
              <button
                onClick={() => setActiveView('saved')}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Save Trip
              </button>
            </div>
            {[
              {
                day: 'Day 1 — Arrival & Local Highlights',
                items: [
                  '09:00 AM • Check-in and breakfast',
                  '12:00 PM • Sightseeing attraction suggestion (Gemini API)',
                  '06:30 PM • Evening market & dinner recommendation',
                ],
              },
              {
                day: 'Day 2 — Exploration & Activities',
                items: [
                  '08:30 AM • Morning outdoor activity',
                  '01:00 PM • Local lunch spot & travel note',
                  '05:00 PM • Scenic viewpoint / culture visit',
                ],
              },
              {
                day: 'Day 3 — Departure',
                items: [
                  '09:30 AM • Souvenir shopping / leisure morning',
                  '01:30 PM • Check-out & return transit',
                ],
              },
            ].map((block) => (
              <div
                key={block.day}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-lg font-semibold">{block.day}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {block.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {activeView === 'budget' && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold">Budget Planner</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium uppercase text-slate-500">
                  Total Budget Limit
                </p>
                <p className="mt-2 text-2xl font-bold">INR 15,000</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium uppercase text-slate-500">
                  Estimated Spend
                </p>
                <p className="mt-2 text-2xl font-bold">INR 11,400</p>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5">
                <p className="text-xs font-medium uppercase text-indigo-700">
                  Remaining
                </p>
                <p className="mt-2 text-2xl font-bold text-indigo-900">
                  INR 3,600
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="mb-4 text-lg font-semibold">Category Breakdown</h3>
              <div className="space-y-3">
                {[
                  ['Travel', 'INR 3,500'],
                  ['Stay', 'INR 4,200'],
                  ['Food', 'INR 2,200'],
                  ['Activities', 'INR 1,500'],
                ].map(([cat, amount]) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  >
                    <span className="font-medium">{cat}</span>
                    <span>{amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeView === 'saved' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">Saved Trips Dashboard</h2>
              <button
                onClick={() => setActiveView('setup')}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                + New Trip
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_TRIPS.map((trip) => (
                <TripCard
                  key={trip.title}
                  {...trip}
                  onOpen={() => setActiveView('itinerary')}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateEvent() {
  const router = useRouter()

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    isPrivate: false
  })

  async function handleSubmit(e: any) {
    e.preventDefault()

    const res = await fetch("/api/events/create", {
      method: "POST",
      body: JSON.stringify(form)
    })

    const data = await res.json()

    if (data.privateCode) {
      alert("Private Code: " + data.privateCode)
    }

    router.push("/my-events")
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">

      <div className="w-full max-w-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-800 p-10 rounded-2xl shadow-xl">

        {/* Header */}
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
          Create New Event
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block text-slate-400 mb-2 text-sm">
              Event Title
            </label>
            <input
              placeholder="Enter event title"
              className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              onChange={e => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-slate-400 mb-2 text-sm">
              Description
            </label>
            <textarea
              placeholder="Write event description..."
              rows={4}
              className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* Date & Location */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block text-slate-400 mb-2 text-sm">
                Date
              </label>
              <input
                type="date"
                className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={e => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-2 text-sm">
                Location
              </label>
              <input
                placeholder="Enter location"
                className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={e => setForm({ ...form, location: e.target.value })}
              />
            </div>

          </div>

          {/* Private Toggle */}
          <div className="flex items-center justify-between bg-slate-800/60 border border-slate-700 p-4 rounded-xl">
            <div>
              <p className="font-medium">Private Event</p>
              <p className="text-sm text-slate-400">
                Only users with a code can join
              </p>
            </div>

            <input
              type="checkbox"
              className="w-5 h-5 accent-indigo-600"
              onChange={e =>
                setForm({ ...form, isPrivate: e.target.checked })
              }
            />
          </div>

          {/* Submit Button */}
          <button
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-indigo-500/20 transition duration-300"
          >
            Create Event →
          </button>

        </form>
      </div>
    </div>
  )
}
"use client"

import { useEffect, useState } from "react"

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    fetch("/api/events/dashboard")
      .then(res => res.json())
      .then(setStats)
  }, [])

  if (!stats) return null

  return (
    <div className="min-h-[80vh]">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Organizer Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          Track your event performance and attendance analytics.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard
          title="Total Events"
          value={stats.totalEvents}
          icon="🎯"
        />
        <StatCard
          title="Registrations"
          value={stats.totalRegistrations}
          icon="📝"
        />
        <StatCard
          title="Present"
          value={stats.present}
          icon="✅"
        />
        <StatCard
          title="Absent"
          value={stats.absent}
          icon="❌"
        />
      </div>
    </div>
  )
}

function StatCard({ title, value, icon }: any) {
  return (
    <div className="group relative bg-slate-900/70 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-indigo-500/20 transition-all duration-300">

      <div className="text-3xl mb-4">{icon}</div>

      <h3 className="text-slate-400 text-sm uppercase tracking-wide">
        {title}
      </h3>

      <p className="text-4xl font-extrabold text-indigo-400 mt-2 group-hover:text-indigo-300 transition">
        {value}
      </p>
    </div>
  )
}
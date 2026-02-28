"use client"

import { useEffect, useState } from "react"

export default function Profile() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetch("/api/user/me")
      .then(res => res.json())
      .then(setUser)
  }, [])

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <a
          href="/login"
          className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-indigo-500/30 transition duration-300"
        >
          Login to View Profile
        </a>
      </div>
    )
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-slate-900/70 backdrop-blur-xl border border-slate-800 p-10 rounded-3xl shadow-xl hover:shadow-indigo-500/30 transition-all duration-300">

        {/* Header */}
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent text-center">
          Your Profile
        </h2>

        {/* User Card */}
        <div className="space-y-6">
          <ProfileRow label="Name" value={user.name} />
          <ProfileRow label="Email" value={user.email} />
          <ProfileRow label="Role" value={user.role} highlight />
        </div>

        {/* Optional Edit Button */}
        <button
          className="mt-10 w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 hover:shadow-indigo-500/30 transition duration-300"
        >
          Edit Profile
        </button>
      </div>
    </div>
  )
}

function ProfileRow({ label, value, highlight = false }: any) {
  return (
    <div className="flex justify-between items-center px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl shadow-sm hover:shadow-indigo-500/20 transition duration-300">
      <span className="text-slate-400 font-medium">{label}</span>
      <span className={`font-semibold ${highlight ? "text-indigo-400" : "text-white"}`}>
        {value}
      </span>
    </div>
  )
}
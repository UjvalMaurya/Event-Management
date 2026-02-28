"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Register() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  })
  const [error, setError] = useState("")       // ✅ Error message state
  const [loading, setLoading] = useState(false) // ✅ Loading state

  async function handleSubmit(e: any) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Something went wrong")
        setLoading(false)
        return
      }

      // Success: navigate to login
      setLoading(false)
      router.replace("/login")
    } catch (err) {
      setError("Network error. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-10">

        <h2 className="text-3xl font-bold text-indigo-400 mb-2">
          Create Account
        </h2>
        <p className="text-slate-400 mb-8 text-sm">
          Join Eventify and start managing events.
        </p>

        {/* Error message */}
        {error && (
          <div className="bg-red-700 text-red-100 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <input
            placeholder="Full Name"
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            onChange={e => setForm({...form, name:e.target.value})}
          />

          <input
            placeholder="Email Address"
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            onChange={e => setForm({...form, email:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            onChange={e => setForm({...form, password:e.target.value})}
          />

          <select
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            onChange={e => setForm({...form, role:e.target.value})}
          >
            <option value="USER">User</option>
            <option value="ORGANIZER">Organizer</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 py-3 rounded-lg font-semibold ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-slate-400 mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-400 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}
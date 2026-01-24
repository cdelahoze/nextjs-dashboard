'use client'

import { useEffect } from 'react'

export default function DashboardError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Dashboard error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">Error en el Dashboard</h2>
        <p className="mb-4 text-sm text-gray-600">{error?.message}</p>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => reset()}
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Reintentar
          </button>
        </div>
      </div>
    </div>
  )
}

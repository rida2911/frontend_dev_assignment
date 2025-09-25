'use client'
import { WorkerType } from '@/types/workers'
import Image from 'next/image'
import { useState, useEffect, useMemo } from 'react'

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])

  // Load workers data from JSON (later we will replace with API)
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      }
    }
    loadData()
  }, [])

  // Sort & filter memoized for performance
  const displayedWorkers = useMemo(() => {
    return workersData
      .filter(worker => worker.pricePerDay > 0)
      .filter(worker => worker.id !== null)
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [workersData])

  return (
    <main className="container mx-auto px-4 py-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">Our Workers</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayedWorkers.map((worker: WorkerType) => (
          <article
            key={worker.id}
            className="bg-white border rounded-2xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="relative w-full h-48 rounded-t-2xl overflow-hidden">
              <Image
                src={worker.image}
                alt={worker.name}
                fill
                className="object-cover"
                priority={worker.id <= 10}
              />
            </div>
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900">{worker.name}</h2>
              <p className="text-gray-500">{worker.service}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-medium text-gray-900">
                  ₹{Math.round(worker.pricePerDay * 1.18)} / day
                </span>
                <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">
                  Book
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

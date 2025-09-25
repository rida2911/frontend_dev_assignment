'use client'
import { WorkerType } from '@/types/workers'
import Image from 'next/image'
import { useState, useEffect, useMemo } from 'react'

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [serviceFilter, setServiceFilter] = useState<string>('All')
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9

  // Fetch workers from API
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const res = await fetch('/api/workers')
        const json = await res.json()
        if (!json.success) throw new Error(json.error)
        setWorkersData(json.data)
      } catch (err) {
        setError('Failed to load workers. Try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchWorkers()
  }, [])

  // Filter & sort workers
  const filteredWorkers = useMemo(() => {
    let data = [...workersData]
    if (serviceFilter !== 'All') data = data.filter(w => w.service === serviceFilter)
    if (maxPrice !== null) data = data.filter(w => w.pricePerDay <= maxPrice)
    return data.sort((a, b) => a.name.localeCompare(b.name))
  }, [workersData, serviceFilter, maxPrice])

  // Pagination logic
  const totalPages = Math.ceil(filteredWorkers.length / itemsPerPage)
  const paginatedWorkers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredWorkers.slice(start, start + itemsPerPage)
  }, [filteredWorkers, currentPage])

  // Skeleton component
  const SkeletonCard = () => (
    <div className="bg-gray-200 animate-pulse rounded-2xl h-72" />
  )

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Our Workers</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(itemsPerPage).fill(0).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      </main>
    )
  }

  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>

  // Get unique services for filter dropdown
  const serviceOptions = ['All', ...Array.from(new Set(workersData.map(w => w.service)))]

  return (
    <main className="container mx-auto px-4 py-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">Our Workers</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
        <div>
          <label className="mr-2 font-medium">Service:</label>
          <select
            className="border rounded-md px-2 py-1"
            value={serviceFilter}
            onChange={(e) => { setServiceFilter(e.target.value); setCurrentPage(1) }}
          >
            {serviceOptions.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium">Max Price/day:</label>
          <input
            type="number"
            className="border rounded-md px-2 py-1 w-24"
            value={maxPrice ?? ''}
            onChange={(e) => { setMaxPrice(e.target.value ? Number(e.target.value) : null); setCurrentPage(1) }}
            placeholder="Any"
          />
        </div>
      </div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {paginatedWorkers.map(worker => (
          <article
            key={worker.id}
            className="bg-white border rounded-2xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="relative w-full h-48 rounded-t-2xl overflow-hidden">
              <Image src={worker.image} alt={worker.name} fill className="object-cover" />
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded-md disabled:opacity-50"
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded-md ${currentPage === i + 1 ? 'bg-indigo-600 text-white' : ''}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded-md disabled:opacity-50"
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </main>
  )
}

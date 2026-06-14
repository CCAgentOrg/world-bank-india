import { useEffect, useState, useMemo } from 'react'
import { Search, ArrowUpDown } from 'lucide-react'

interface Project {
  id: string
  project_name: string
  regionname: string
  totalamt: number | null
  boardapprovaldate: string
  lendprojectcost: number | null
  major_sectors: string | null
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<'totalamt' | 'boardapprovaldate' | 'project_name'>('totalamt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [page, setPage] = useState(1)
  const PER_PAGE = 50

  useEffect(() => {
    fetch('/data/project_list.json')
      .then(r => r.json())
      .then(data => setProjects(data))
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return projects
    const q = search.toLowerCase()
    return projects.filter(p =>
      p.project_name?.toLowerCase().includes(q) ||
      p.id?.toLowerCase().includes(q) ||
      p.regionname?.toLowerCase().includes(q)
    )
  }, [projects, search])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let va: number | string = 0
      let vb: number | string = 0
      if (sortField === 'totalamt') {
        va = a.totalamt ?? 0
        vb = b.totalamt ?? 0
      } else if (sortField === 'boardapprovaldate') {
        va = a.boardapprovaldate ?? ''
        vb = b.boardapprovaldate ?? ''
      } else {
        va = a.project_name ?? ''
        vb = b.project_name ?? ''
      }
      const cmp = typeof va === 'string'
        ? va.localeCompare(vb as string)
        : (va as number) - (vb as number)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortField, sortDir])

  const totalPages = Math.ceil(sorted.length / PER_PAGE)
  const paged = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">All Projects</h1>
      <p className="text-stone-400 text-sm">
        {sorted.length} projects found • Page {page} of {totalPages}
      </p>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
        <input
          type="text"
          placeholder="Search by name, ID, or region..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-stone-800 rounded-lg text-sm focus:outline-none focus:border-red-500/50 text-stone-100 placeholder-stone-600"
        />
      </div>

      {/* Table */}
      <div className="bg-stone-900/50 border border-stone-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-800 text-stone-400 text-left">
                <th
                  className="px-4 py-3 font-medium cursor-pointer hover:text-stone-200 select-none"
                  onClick={() => toggleSort('project_name')}
                >
                  <span className="flex items-center gap-1">
                    Project
                    {sortField === 'project_name' && <ArrowUpDown className="w-3 h-3" />}
                  </span>
                </th>
                <th className="px-4 py-3 font-medium">Region</th>
                <th
                  className="px-4 py-3 font-medium cursor-pointer hover:text-stone-200 select-none text-right"
                  onClick={() => toggleSort('boardapprovaldate')}
                >
                  <span className="flex items-center justify-end gap-1">
                    Year
                    {sortField === 'boardapprovaldate' && <ArrowUpDown className="w-3 h-3" />}
                  </span>
                </th>
                <th
                  className="px-4 py-3 font-medium cursor-pointer hover:text-stone-200 select-none text-right"
                  onClick={() => toggleSort('totalamt')}
                >
                  <span className="flex items-center justify-end gap-1">
                    Amount
                    {sortField === 'totalamt' && <ArrowUpDown className="w-3 h-3" />}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map(p => (
                <tr key={p.id} className="border-b border-stone-800/50 hover:bg-stone-800/30">
                  <td className="px-4 py-2.5 max-w-lg">
                    <div className="truncate font-medium">{p.project_name || '—'}</div>
                    <div className="text-xs text-stone-500">{p.id}</div>
                  </td>
                  <td className="px-4 py-2.5 text-stone-400">{p.regionname || '—'}</td>
                  <td className="px-4 py-2.5 text-stone-400 text-right font-mono">
                    {p.boardapprovaldate?.slice(0, 4) || '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-red-400">
                    {p.totalamt ? `$${(p.totalamt / 1e6).toFixed(0)}M` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page <= 1}
          className="px-3 py-1.5 bg-stone-800 rounded text-sm disabled:opacity-30 hover:bg-stone-700 transition-colors"
        >
          Previous
        </button>
        <span className="text-sm text-stone-400">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
          className="px-3 py-1.5 bg-stone-800 rounded text-sm disabled:opacity-30 hover:bg-stone-700 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  )
}

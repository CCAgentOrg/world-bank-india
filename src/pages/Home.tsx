import { useEffect, useState } from 'react'
import {
  AreaChart, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Area
} from 'recharts'

interface Summary {
  total_projects: number
  total_amount_bn: number
  total_documents: number
  projects_with_amounts: number
  first_date: string
  last_date: string
}

interface DecadeRow {
  decade: number
  count: number
  total: number
  avg: number
}

interface TimelineRow {
  year: number
  count: number
  total: number
}

interface TopProject {
  id: string
  project_name: string
  totalamt: number
  boardapprovaldate: string
}

interface DocType {
  docty: string
  count: number
}

export default function Home() {
  const [summary, setSummary] = useState<Summary | null>(null)
  const [decades, setDecades] = useState<DecadeRow[]>([])
  const [timeline, setTimeline] = useState<TimelineRow[]>([])
  const [topProjects, setTopProjects] = useState<TopProject[]>([])
  const [docTypes, setDocTypes] = useState<DocType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/data/summary.json').then(r => r.json()),
      fetch('/data/by_decade.json').then(r => r.json()),
      fetch('/data/timeline.json').then(r => r.json()),
      fetch('/data/top_projects.json').then(r => r.json()),
      fetch('/data/doc_types.json').then(r => r.json()),
    ]).then(([s, d, t, tp, dt]) => {
      setSummary(s[0])
      setDecades(d)
      setTimeline(t)
      setTopProjects(tp)
      setDocTypes(dt)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-stone-400 animate-pulse">Loading data...</div>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Hero Stats */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-2">
          World Bank in India
        </h1>
        <p className="text-stone-400 max-w-2xl mx-auto">
          1,113 projects spanning 1949–2026. $152 billion in commitments.
          26,704 associated documents. A data-grounded examination of
          the World Bank's role in India's development trajectory.
        </p>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Projects"
          value={summary?.total_projects?.toLocaleString() ?? '—'}
        />
        <StatCard
          label="Total Commitment"
          value={`$${summary?.total_amount_bn?.toFixed(0) ?? '—'}B`}
          sub="with amounts known"
        />
        <StatCard
          label="Documents"
          value={summary?.total_documents?.toLocaleString() ?? '—'}
        />
        <StatCard
          label="Time Span"
          value={`${summary?.first_date?.slice(0, 4) ?? '—'}–${summary?.last_date?.slice(0, 4) ?? '—'}`}
          sub="77 years"
        />
      </div>

      {/* Cumulative Lending Chart */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Cumulative Lending Over Time</h2>
        <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeline.map((d, i, arr) => ({
              ...d,
              cumulative: arr.slice(0, i + 1).reduce((s, r) => s + (r.total || 0), 0) / 1e9,
            }))}>
              <Area
                type="monotone"
                dataKey="cumulative"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <XAxis dataKey="year" tick={{ fill: '#78716c', fontSize: 12 }} />
              <YAxis
                tick={{ fill: '#78716c', fontSize: 12 }}
                tickFormatter={v => `$${v}B`}
              />
              <Tooltip
                contentStyle={{
                  background: '#1c1917',
                  border: '1px solid #292524',
                  borderRadius: '8px',
                  color: '#f5f5f4',
                }}
                formatter={(value: any) => [`$${((value || 0) / 1e9).toFixed(1)}B`, 'Cumulative']}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Projects by Decade */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Projects by Decade</h2>
        <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={decades}>
              <Bar dataKey="count" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <XAxis
                dataKey="decade"
                tickFormatter={v => `${v}s`}
                tick={{ fill: '#78716c', fontSize: 12 }}
              />
              <YAxis tick={{ fill: '#78716c', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: '#1c1917',
                  border: '1px solid #292524',
                  borderRadius: '8px',
                  color: '#f5f5f4',
                }}
                formatter={(value: any, name: any) => [
                  name === 'count' ? value : `$${((value || 0) / 1e9).toFixed(1)}B`,
                  name === 'count' ? 'Projects' : 'Total Amount',
                ]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Top Projects Table */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Largest Projects by Commitment</h2>
        <div className="bg-stone-900/50 border border-stone-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400 text-left">
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="px-4 py-3 font-medium">Year</th>
                  <th className="px-4 py-3 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {topProjects.slice(0, 15).map(p => (
                  <tr key={p.id} className="border-b border-stone-800/50 hover:bg-stone-800/30">
                    <td className="px-4 py-2.5 max-w-md truncate">{p.project_name}</td>
                    <td className="px-4 py-2.5 text-stone-400">
                      {p.boardapprovaldate?.slice(0, 4)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-red-400">
                      ${(p.totalamt / 1e9).toFixed(2)}B
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Document Types Summary */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Document Types</h2>
        <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={docTypes.slice(0, 10)} layout="vertical">
              <Bar dataKey="count" fill="#a8a29e" radius={[0, 4, 4, 0]} />
              <XAxis type="number" tick={{ fill: '#78716c', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="docty"
                tick={{ fill: '#78716c', fontSize: 11 }}
                width={180}
              />
              <Tooltip
                contentStyle={{
                  background: '#1c1917',
                  border: '1px solid #292524',
                  borderRadius: '8px',
                  color: '#f5f5f4',
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-4 text-center">
      <div className="text-xs uppercase tracking-wider text-stone-500 mb-1">{label}</div>
      <div className="text-2xl font-bold text-red-400">{value}</div>
      {sub && <div className="text-xs text-stone-500 mt-0.5">{sub}</div>}
    </div>
  )
}

export const templates = [
  {
    id: 'template-dashboard',
    title: 'Mini Dashboard',
    category: 'Templates',
    description: 'A lightweight dashboard layout with nav + KPIs.',
    reactCode: `export function MiniDashboard() {
  const stats = [
    { label: 'MRR', value: '$12.4k' },
    { label: 'Trials', value: '312' },
    { label: 'Churn', value: '1.8%' },
  ]
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Overview</div>
        <button className="h-9 rounded-md border border-white/15 bg-transparent px-3 text-sm font-medium text-white hover:bg-white/10">Export</button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="text-sm text-white/70">{s.label}</div>
            <div className="mt-2 text-2xl font-semibold">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
        <div className="text-sm font-semibold">Activity</div>
        <div className="mt-2 text-sm text-white/70">Connect your data source to see charts and events.</div>
      </div>
    </div>
  )
}`,
    htmlCode: `<div class="rounded-2xl border border-white/10 bg-white/5 p-6">
  <div class="flex items-center justify-between">
    <div class="text-sm font-semibold">Overview</div>
    <button class="h-9 rounded-md border border-white/15 bg-transparent px-3 text-sm font-medium text-white hover:bg-white/10">Export</button>
  </div>
  <div class="mt-4 grid gap-4 sm:grid-cols-3">
    <div class="rounded-xl border border-white/10 bg-black/20 p-4">
      <div class="text-sm text-white/70">MRR</div>
      <div class="mt-2 text-2xl font-semibold">$12.4k</div>
    </div>
    <div class="rounded-xl border border-white/10 bg-black/20 p-4">
      <div class="text-sm text-white/70">Trials</div>
      <div class="mt-2 text-2xl font-semibold">312</div>
    </div>
    <div class="rounded-xl border border-white/10 bg-black/20 p-4">
      <div class="text-sm text-white/70">Churn</div>
      <div class="mt-2 text-2xl font-semibold">1.8%</div>
    </div>
  </div>
  <div class="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
    <div class="text-sm font-semibold">Activity</div>
    <div class="mt-2 text-sm text-white/70">Connect your data source to see charts and events.</div>
  </div>
</div>`,
    preview: () => {
      const stats = [
        { label: 'MRR', value: '$12.4k' },
        { label: 'Trials', value: '312' },
        { label: 'Churn', value: '1.8%' },
      ]
      return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Overview</div>
            <button className="h-9 rounded-md border border-white/15 bg-transparent px-3 text-sm font-medium text-white hover:bg-white/10">
              Export
            </button>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <div className="text-sm text-white/70">{s.label}</div>
                <div className="mt-2 text-2xl font-semibold">{s.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="text-sm font-semibold">Activity</div>
            <div className="mt-2 text-sm text-white/70">Connect your data source to see charts and events.</div>
          </div>
        </div>
      )
    },
  },
]

export const components = [
  {
    id: 'button-row',
    title: 'Button Row',
    category: 'Components',
    description: 'Primary/secondary actions with a compact layout.',
    reactCode: `export function ButtonRow() {
  return (
    <div className="flex items-center gap-3">
      <button className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Get started</button>
      <button className="rounded-md border border-white/15 bg-transparent px-4 py-2 text-sm font-medium text-white hover:bg-white/10">Live preview</button>
    </div>
  )
}`,
    htmlCode: `<div class="flex items-center gap-3">
  <button class="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Get started</button>
  <button class="rounded-md border border-white/15 bg-transparent px-4 py-2 text-sm font-medium text-white hover:bg-white/10">Live preview</button>
</div>`,
    preview: () => (
      <div className="flex items-center gap-3">
        <button className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
          Get started
        </button>
        <button className="rounded-md border border-white/15 bg-transparent px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
          Live preview
        </button>
      </div>
    ),
  },
  {
    id: 'stat-cards',
    title: 'Stat Cards',
    category: 'Components',
    description: 'Three KPI cards for dashboards.',
    reactCode: `const stats = [
  { label: 'Revenue', value: '$48.2k', delta: '+12%' },
  { label: 'Active users', value: '18,430', delta: '+4.1%' },
  { label: 'Conversion', value: '3.6%', delta: '+0.3%' },
]

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/70">{s.label}</div>
          <div className="mt-2 text-2xl font-semibold">{s.value}</div>
          <div className="mt-1 text-sm text-white/70">{s.delta} vs last week</div>
        </div>
      ))}
    </div>
  )
}`,
    htmlCode: `<div class="grid gap-4 sm:grid-cols-3">
  <div class="rounded-xl border border-white/10 bg-white/5 p-4">
    <div class="text-sm text-white/70">Revenue</div>
    <div class="mt-2 text-2xl font-semibold">$48.2k</div>
    <div class="mt-1 text-sm text-white/70">+12% vs last week</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/5 p-4">
    <div class="text-sm text-white/70">Active users</div>
    <div class="mt-2 text-2xl font-semibold">18,430</div>
    <div class="mt-1 text-sm text-white/70">+4.1% vs last week</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/5 p-4">
    <div class="text-sm text-white/70">Conversion</div>
    <div class="mt-2 text-2xl font-semibold">3.6%</div>
    <div class="mt-1 text-sm text-white/70">+0.3% vs last week</div>
  </div>
</div>`,
    preview: () => {
      const stats = [
        { label: 'Revenue', value: '$48.2k', delta: '+12%' },
        { label: 'Active users', value: '18,430', delta: '+4.1%' },
        { label: 'Conversion', value: '3.6%', delta: '+0.3%' },
      ]
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm text-white/70">{s.label}</div>
              <div className="mt-2 text-2xl font-semibold">{s.value}</div>
              <div className="mt-1 text-sm text-white/70">{s.delta} vs last week</div>
            </div>
          ))}
        </div>
      )
    },
  },
  {
    id: 'auth-card',
    title: 'Login Card',
    category: 'Components',
    description: 'A clean auth form card for apps and dashboards.',
    reactCode: `export function LoginCard() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-lg font-semibold">Sign in</div>
      <div className="mt-1 text-sm text-white/70">Use your email and password.</div>
      <div className="mt-5 grid gap-3">
        <label className="grid gap-1">
          <span className="text-sm text-white/70">Email</span>
          <input className="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30" placeholder="you@company.com" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-white/70">Password</span>
          <input type="password" className="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30" placeholder="••••••••" />
        </label>
        <button className="mt-2 h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Continue</button>
      </div>
    </div>
  )
}`,
    htmlCode: `<div class="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">
  <div class="text-lg font-semibold">Sign in</div>
  <div class="mt-1 text-sm text-white/70">Use your email and password.</div>
  <div class="mt-5 grid gap-3">
    <label class="grid gap-1">
      <span class="text-sm text-white/70">Email</span>
      <input class="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30" placeholder="you@company.com" />
    </label>
    <label class="grid gap-1">
      <span class="text-sm text-white/70">Password</span>
      <input type="password" class="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30" placeholder="••••••••" />
    </label>
    <button class="mt-2 h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Continue</button>
  </div>
</div>`,
    preview: () => (
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="text-lg font-semibold">Sign in</div>
        <div className="mt-1 text-sm text-white/70">Use your email and password.</div>
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm text-white/70">Email</span>
            <input
              className="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30"
              placeholder="you@company.com"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-white/70">Password</span>
            <input
              type="password"
              className="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none focus:ring-2 focus:ring-white/30"
              placeholder="••••••••"
            />
          </label>
          <button className="mt-2 h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            Continue
          </button>
        </div>
      </div>
    ),
  },
]

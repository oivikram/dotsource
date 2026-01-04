export const blocks = [
  {
    id: 'hero-simple',
    title: 'Hero + CTA',
    category: 'Blocks',
    description: 'A hero block for landing pages.',
    reactCode: `export function HeroCTA() {
  return (
    <div className="rounded-2xl border border-white/10 bg-linear-to-b from-white/10 to-white/5 p-8">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/80">
          <span className="h-2 w-2 rounded-full bg-white/60" />
          Ready-to-use Tailwind UI
        </div>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Build faster with components, blocks, and templates.</h1>
        <p className="mt-3 text-white/70">Drop-in sections for websites, apps, dashboards, and commerce. Copy HTML or React.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button className="h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Browse library</button>
          <button className="h-10 rounded-md border border-white/15 bg-transparent px-4 text-sm font-medium text-white hover:bg-white/10">View templates</button>
        </div>
      </div>
    </div>
  )
}`,
    htmlCode: `<div class="rounded-2xl border border-white/10 bg-linear-to-b from-white/10 to-white/5 p-8">
  <div class="max-w-2xl">
    <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/80">
      <span class="h-2 w-2 rounded-full bg-white/60"></span>
      Ready-to-use Tailwind UI
    </div>
    <h1 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Build faster with components, blocks, and templates.</h1>
    <p class="mt-3 text-white/70">Drop-in sections for websites, apps, dashboards, and commerce. Copy HTML or React.</p>
    <div class="mt-6 flex flex-wrap items-center gap-3">
      <button class="h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Browse library</button>
      <button class="h-10 rounded-md border border-white/15 bg-transparent px-4 text-sm font-medium text-white hover:bg-white/10">View templates</button>
    </div>
  </div>
</div>`,
    preview: () => (
      <div className="rounded-2xl border border-white/10 bg-linear-to-b from-white/10 to-white/5 p-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            Ready-to-use Tailwind UI
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Build faster with components, blocks, and templates.
          </h1>
          <p className="mt-3 text-white/70">
            Drop-in sections for websites, apps, dashboards, and commerce. Copy HTML or React.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button className="h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
              Browse library
            </button>
            <button className="h-10 rounded-md border border-white/15 bg-transparent px-4 text-sm font-medium text-white hover:bg-white/10">
              View templates
            </button>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'feature-grid',
    title: 'Feature Grid',
    category: 'Blocks',
    description: 'Three features for marketing pages.',
    reactCode: `const features = [
  { title: 'HTML + React', body: 'Copy the format you need with one click.' },
  { title: 'Fast loading', body: 'No heavy dependencies or images required.' },
  { title: 'Tailwind-first', body: 'Built with utility classes for easy edits.' },
]

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {features.map((f) => (
        <div key={f.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
          <div className="text-base font-semibold">{f.title}</div>
          <div className="mt-2 text-sm text-white/70">{f.body}</div>
        </div>
      ))}
    </div>
  )
}`,
    htmlCode: `<div class="grid gap-4 sm:grid-cols-3">
  <div class="rounded-xl border border-white/10 bg-white/5 p-5">
    <div class="text-base font-semibold">HTML + React</div>
    <div class="mt-2 text-sm text-white/70">Copy the format you need with one click.</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/5 p-5">
    <div class="text-base font-semibold">Fast loading</div>
    <div class="mt-2 text-sm text-white/70">No heavy dependencies or images required.</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/5 p-5">
    <div class="text-base font-semibold">Tailwind-first</div>
    <div class="mt-2 text-sm text-white/70">Built with utility classes for easy edits.</div>
  </div>
</div>`,
    preview: () => {
      const features = [
        { title: 'HTML + React', body: 'Copy the format you need with one click.' },
        { title: 'Fast loading', body: 'No heavy dependencies or images required.' },
        { title: 'Tailwind-first', body: 'Built with utility classes for easy edits.' },
      ]
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="text-base font-semibold">{f.title}</div>
              <div className="mt-2 text-sm text-white/70">{f.body}</div>
            </div>
          ))}
        </div>
      )
    },
  },
]

export const sections = [
  {
    id: 'navbar',
    title: 'Navbar',
    category: 'Sections',
    description: 'A simple top nav for websites and apps.',
    reactCode: `export function Navbar() {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-white/10" />
        <div className="text-sm font-semibold">DotSource UI</div>
      </div>
      <div className="hidden items-center gap-4 text-sm text-white/70 sm:flex">
        <a className="hover:text-white" href="#">Components</a>
        <a className="hover:text-white" href="#">Blocks</a>
        <a className="hover:text-white" href="#">Templates</a>
      </div>
      <button className="h-9 rounded-md bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Sign up</button>
    </div>
  )
}`,
    htmlCode: `<div class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
  <div class="flex items-center gap-3">
    <div class="h-9 w-9 rounded-lg bg-white/10"></div>
    <div class="text-sm font-semibold">DotSource UI</div>
  </div>
  <div class="hidden items-center gap-4 text-sm text-white/70 sm:flex">
    <a class="hover:text-white" href="#">Components</a>
    <a class="hover:text-white" href="#">Blocks</a>
    <a class="hover:text-white" href="#">Templates</a>
  </div>
  <button class="h-9 rounded-md bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100">Sign up</button>
</div>`,
    preview: () => (
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-white/10" />
          <div className="text-sm font-semibold">DotSource UI</div>
        </div>
        <div className="hidden items-center gap-4 text-sm text-white/70 sm:flex">
          <a className="hover:text-white" href="#">
            Components
          </a>
          <a className="hover:text-white" href="#">
            Blocks
          </a>
          <a className="hover:text-white" href="#">
            Templates
          </a>
        </div>
        <button className="h-9 rounded-md bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
          Sign up
        </button>
      </div>
    ),
  },
  {
    id: 'footer',
    title: 'Footer',
    category: 'Sections',
    description: 'A compact footer with links.',
    reactCode: `export function Footer() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold">DotSource UI</div>
          <div className="mt-1 text-sm text-white/70">Components and templates for Tailwind.</div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
          <a className="hover:text-white" href="#">Docs</a>
          <a className="hover:text-white" href="#">Changelog</a>
          <a className="hover:text-white" href="#">License</a>
          <a className="hover:text-white" href="#">Contact</a>
        </div>
      </div>
      <div className="mt-6 text-xs text-white/50">© ${new Date().getFullYear()} DotSource UI</div>
    </div>
  )
}`,
    htmlCode: `<div class="rounded-2xl border border-white/10 bg-white/5 p-6">
  <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <div class="text-sm font-semibold">DotSource UI</div>
      <div class="mt-1 text-sm text-white/70">Components and templates for Tailwind.</div>
    </div>
    <div class="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
      <a class="hover:text-white" href="#">Docs</a>
      <a class="hover:text-white" href="#">Changelog</a>
      <a class="hover:text-white" href="#">License</a>
      <a class="hover:text-white" href="#">Contact</a>
    </div>
  </div>
  <div class="mt-6 text-xs text-white/50">© ${new Date().getFullYear()} DotSource UI</div>
</div>`,
    preview: () => (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold">DotSource UI</div>
            <div className="mt-1 text-sm text-white/70">Components and templates for Tailwind.</div>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
            <a className="hover:text-white" href="#">
              Docs
            </a>
            <a className="hover:text-white" href="#">
              Changelog
            </a>
            <a className="hover:text-white" href="#">
              License
            </a>
            <a className="hover:text-white" href="#">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-6 text-xs text-white/50">© {new Date().getFullYear()} DotSource UI</div>
      </div>
    ),
  },
]

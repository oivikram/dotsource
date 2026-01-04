import { useState } from 'react'

const CopyButton = ({ getText }) => {
  const [state, setState] = useState('idle')

  const onCopy = async () => {
    const text = typeof getText === 'function' ? getText() : ''
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
      window.setTimeout(() => setState('idle'), 900)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setState('copied')
      window.setTimeout(() => setState('idle'), 900)
    }
  }

  return (
    <button
      onClick={onCopy}
      className="inline-flex h-9 items-center justify-center rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
      {state === 'copied' ? 'Copied' : 'Copy'}
    </button>
  )
}

export default CopyButton

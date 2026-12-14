'use client'

import { useEffect, useRef, useState } from 'react'
import { trackConversion } from '@/lib/google-tag'

const WHATSAPP_NUMBER = '27763473736'

const NEEDS = ['Repair', 'Service', 'Installation', 'Not sure']
const FUELS = ['Diesel', 'Petrol', 'Not sure']
const TIMES = ['Emergency', 'This week', 'Just a quote']
const TITLES = [
  'What do you need?',
  'About your generator',
  'Where and how soon?',
  'Your details',
  'Your job card',
]

const field =
  'block w-full border border-[#1a1a1a]/25 bg-[#f5f4f0] px-4 py-3 text-base text-[#1a1a1a] focus:border-[#c8a84b] focus:bg-white focus:outline-2 focus:outline-[#c8a84b]'
const label = 'mb-1.5 block text-sm font-bold text-[#1a1a1a]'

function Choices({
  options,
  value,
  onPick,
}: {
  options: string[]
  value: string
  onPick: (option: string) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onPick(option)}
          className={`min-h-14 border-2 px-3 py-3 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a] ${
            value === option
              ? 'border-[#c8a84b] bg-[#c8a84b] text-[#0a0a0a]'
              : 'border-[#1a1a1a]/20 bg-white text-[#1a1a1a] hover:border-[#c8a84b]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default function QuoteForm() {
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(false)
  const [data, setData] = useState({
    need: '',
    fuel: '',
    brand: '',
    area: '',
    time: '',
    name: '',
    note: '',
  })
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const set = (key: keyof typeof data) => (value: string) =>
    setData((old) => ({ ...old, [key]: value }))

  // Move keyboard and screen reader users to the new step
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [step])

  const ready = [
    data.need,
    data.fuel,
    data.area.trim() && data.time,
    data.name.trim(),
    true,
  ][step]

  const rows = [
    ['Name', data.name.trim()],
    ['Job', data.need],
    ['Generator', [data.fuel, data.brand.trim()].filter(Boolean).join(', ')],
    ['Area', data.area.trim()],
    ['How soon', data.time],
    ['Note', data.note.trim()],
  ].filter(([, value]) => value)

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    ['*Generator Gents job card*', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n'),
  )}`

  function go(to: number) {
    moved.current = true
    setSent(false)
    setStep(to)
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!ready) return
    if (step < 4) return go(step + 1)

    trackConversion('quote')
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="space-y-5" aria-label="Quote request">
      <div>
        <p className="mb-2 text-sm text-[#1a1a1a]/70">
          {step < 4 ? `Step ${step + 1} of 4` : 'Check it, then send'}
        </p>
        <div className="h-1.5 bg-[#1a1a1a]/10" aria-hidden="true">
          <div
            className="h-full bg-[#c8a84b] transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${Math.min(step + 1, 4) * 25}%` }}
          />
        </div>
      </div>

      <div key={step} className="animate-in fade-in slide-in-from-right-4 space-y-4 duration-300 motion-reduce:animate-none">
        <h3 ref={heading} tabIndex={-1} className="text-xl font-black text-[#1a1a1a] focus:outline-none">
          {TITLES[step]}
        </h3>

        {step === 0 && <Choices options={NEEDS} value={data.need} onPick={set('need')} />}

        {step === 1 && (
          <>
            <Choices options={FUELS} value={data.fuel} onPick={set('fuel')} />
            <div>
              <label htmlFor="brand" className={label}>Brand or size (you can skip this)</label>
              <input id="brand" className={field} value={data.brand} onChange={(e) => set('brand')(e.target.value)} />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label htmlFor="area" className={label}>Your area, for example Sandton</label>
              <input id="area" className={field} autoComplete="address-level2" value={data.area} onChange={(e) => set('area')(e.target.value)} />
            </div>
            <Choices options={TIMES} value={data.time} onPick={set('time')} />
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="name" className={label}>Your name</label>
              <input id="name" className={field} autoComplete="name" value={data.name} onChange={(e) => set('name')(e.target.value)} />
            </div>
            <div>
              <label htmlFor="note" className={label}>What is wrong? (you can skip this)</label>
              <textarea id="note" rows={3} maxLength={500} className={field} value={data.note} onChange={(e) => set('note')(e.target.value)} />
            </div>
          </>
        )}

        {step === 4 && (
          <dl className="border-2 border-[#1a1a1a] divide-y divide-[#1a1a1a]/15">
            {rows.map(([k, v]) => (
              <div key={k} className="flex gap-4 px-4 py-2.5">
                <dt className="w-24 shrink-0 text-sm text-[#1a1a1a]/70">{k}</dt>
                <dd className="min-w-0 break-words text-sm font-bold text-[#1a1a1a]">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="flex gap-3">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} className="min-h-14 border-2 border-[#1a1a1a]/25 px-5 font-bold text-[#1a1a1a]">
            Back
          </button>
        )}
        <button
          type="submit"
          disabled={!ready}
          className={`min-h-14 flex-1 px-4 font-black disabled:cursor-not-allowed disabled:opacity-40 ${
            step === 4 ? 'bg-[#25D366] text-[#0a0a0a]' : 'bg-[#1a1a1a] text-white'
          }`}
        >
          {step === 4 ? 'Send on WhatsApp' : step === 3 ? 'See my job card' : 'Next'}
        </button>
      </div>

      <p className="text-sm text-[#1a1a1a]/70" role="status">
        {sent ? (
          <>
            Now press send in WhatsApp. Did it not open?{' '}
            <a href={url} target="_blank" rel="noopener noreferrer" data-no-track className="font-bold underline">
              Open WhatsApp
            </a>
          </>
        ) : step === 4 ? (
          'Send on WhatsApp opens your chat with the job card typed in. Back lets you change it.'
        ) : !ready ? (
          'Answer this step to continue.'
        ) : step === 3 ? (
          'See my job card shows everything before you send it.'
        ) : (
          'Next goes to the following question.'
        )}
      </p>
    </form>
  )
}

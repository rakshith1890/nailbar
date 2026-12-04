import { useRef, useState, type ChangeEvent } from 'react'
import { useBranding } from '../context/BrandingContext'
import type { Branding } from '../lib/types'
import { Button } from '../components/ui/Button'
import { PageHead } from './ui'

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function SettingsPage() {
  const { branding, updateBranding } = useBranding()
  const [form, setForm] = useState<Branding>(branding)
  const [saved, setSaved] = useState(false)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const bannerInputRef = useRef<HTMLInputElement>(null)

  async function handleImageChange(e: ChangeEvent<HTMLInputElement>, field: 'logoDataUrl' | 'bannerDataUrl') {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const dataUrl = await readFileAsDataUrl(file)
    setForm((f) => ({ ...f, [field]: dataUrl }))
  }

  function updateHour(index: number, key: 'day' | 'hours', value: string) {
    setForm((f) => {
      const hours = [...f.hours]
      hours[index] = { ...hours[index], [key]: value }
      return { ...f, hours }
    })
  }

  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  async function handleSave() {
    setSaving(true)
    setSaveError('')
    try {
      await updateBranding(form)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : 'Could not save.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <PageHead eyebrow="Your site" title="Settings" />
        <p className="-mt-4 max-w-2xl text-sm text-ink-soft">
          Upload your logo and banner, and keep your business details up to date. Changes appear on the public
          site right away.
        </p>
      </div>

      <section className="glass rounded-[1.75rem] p-6">
        <h2 className="font-display text-xl text-ink">Branding</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-ink">Logo</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-blush/40">
                {form.logoDataUrl ? (
                  <img src={form.logoDataUrl} alt="Logo preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="font-display text-xl text-ink">{form.businessName.charAt(0)}</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="min-h-10 rounded-full bg-white px-4 text-sm font-medium text-ink hover:bg-blush/60"
                >
                  Upload logo
                </button>
                {form.logoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, logoDataUrl: null }))}
                    className="text-sm text-ink-soft hover:text-ink"
                  >
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="hidden"
                onChange={(e) => handleImageChange(e, 'logoDataUrl')}
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Banner / hero image</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex h-16 w-28 items-center justify-center overflow-hidden rounded-lg bg-blush/40">
                {form.bannerDataUrl ? (
                  <img src={form.bannerDataUrl} alt="Banner preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-xs text-ink-soft">No banner</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => bannerInputRef.current?.click()}
                  className="min-h-10 rounded-full bg-white px-4 text-sm font-medium text-ink hover:bg-blush/60"
                >
                  Upload banner
                </button>
                {form.bannerDataUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, bannerDataUrl: null }))}
                    className="text-sm text-ink-soft hover:text-ink"
                  >
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={bannerInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => handleImageChange(e, 'bannerDataUrl')}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="glass rounded-[1.75rem] p-6">
        <h2 className="font-display text-xl text-ink">Business details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-medium text-ink">
            Business name
            <input
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-ink">
            Instagram handle
            <input
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-ink sm:col-span-2">
            Tagline
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-ink sm:col-span-2">
            Address
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-ink">
            Phone
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-ink">
            Email
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
            />
          </label>
        </div>
      </section>

      <section className="glass rounded-[1.75rem] p-6">
        <h2 className="font-display text-xl text-ink">Hours</h2>
        <div className="mt-4 flex flex-col gap-3">
          {form.hours.map((h, i) => (
            <div key={i} className="flex gap-3">
              <input
                value={h.day}
                onChange={(e) => updateHour(i, 'day', e.target.value)}
                className="w-36 sm:w-44 min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-sm text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
              />
              <input
                value={h.hours}
                onChange={(e) => updateHour(i, 'hours', e.target.value)}
                className="min-w-0 flex-1 min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-sm text-ink outline-none focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="glass sticky bottom-4 flex items-center gap-4 rounded-full p-2 pl-2">
        <Button onClick={handleSave} disabled={saving} className="px-8">
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
        {saved && <span className="text-sm text-emerald-800">Saved &mdash; live on your site.</span>}
        {saveError && (
          <span role="alert" className="text-sm text-rose-deep">
            Couldn&rsquo;t save: {saveError}
          </span>
        )}
      </div>
    </div>
  )
}

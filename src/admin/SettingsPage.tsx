import { useRef, useState, type ChangeEvent } from 'react'
import { useBranding } from '../context/BrandingContext'
import type { Branding } from '../lib/types'
import { Button } from '../components/ui/Button'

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

  function handleSave() {
    updateBranding(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl text-charcoal">Settings</h1>
        <p className="text-sm text-charcoal-soft">
          Upload your logo and banner, and keep your business details up to date. Changes appear
          on the public site right away.
        </p>
      </div>

      <section className="rounded-xl border border-charcoal/10 bg-ivory p-6">
        <h2 className="font-display text-lg text-charcoal">Branding</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-charcoal">Logo</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-blush/40">
                {form.logoDataUrl ? (
                  <img src={form.logoDataUrl} alt="Logo preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="font-display text-xl text-charcoal">
                    {form.businessName.charAt(0)}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="rounded-lg border border-charcoal/20 px-3 py-2 text-sm font-medium text-charcoal hover:bg-charcoal/5"
                >
                  Upload logo
                </button>
                {form.logoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, logoDataUrl: null }))}
                    className="text-sm text-charcoal-soft hover:text-charcoal"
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
            <p className="text-sm font-medium text-charcoal">Banner / hero image</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex h-16 w-28 items-center justify-center overflow-hidden rounded-lg bg-blush/40">
                {form.bannerDataUrl ? (
                  <img src={form.bannerDataUrl} alt="Banner preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-xs text-charcoal-soft">No banner</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => bannerInputRef.current?.click()}
                  className="rounded-lg border border-charcoal/20 px-3 py-2 text-sm font-medium text-charcoal hover:bg-charcoal/5"
                >
                  Upload banner
                </button>
                {form.bannerDataUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, bannerDataUrl: null }))}
                    className="text-sm text-charcoal-soft hover:text-charcoal"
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

      <section className="rounded-xl border border-charcoal/10 bg-ivory p-6">
        <h2 className="font-display text-lg text-charcoal">Business details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
            Business name
            <input
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
            Instagram handle
            <input
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal sm:col-span-2">
            Tagline
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal sm:col-span-2">
            Address
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
            Phone
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
            Email
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
            />
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-charcoal/10 bg-ivory p-6">
        <h2 className="font-display text-lg text-charcoal">Hours</h2>
        <div className="mt-4 flex flex-col gap-3">
          {form.hours.map((h, i) => (
            <div key={i} className="flex gap-3">
              <input
                value={h.day}
                onChange={(e) => updateHour(i, 'day', e.target.value)}
                className="w-40 rounded-lg border border-charcoal/20 bg-ivory px-3 py-2 text-sm text-charcoal outline-none focus:border-rose"
              />
              <input
                value={h.hours}
                onChange={(e) => updateHour(i, 'hours', e.target.value)}
                className="flex-1 rounded-lg border border-charcoal/20 bg-ivory px-3 py-2 text-sm text-charcoal outline-none focus:border-rose"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-4">
        <Button onClick={handleSave}>Save changes</Button>
        {saved && <span className="text-sm text-emerald-700">Saved &mdash; live on your site.</span>}
      </div>
    </div>
  )
}

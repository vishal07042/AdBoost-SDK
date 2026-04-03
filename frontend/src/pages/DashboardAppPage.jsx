import { useEffect, useState } from 'react'
import { api } from '../lib/api.js'

function Stat({ label, value }) {
  return (
    <div className="border-2 border-ink bg-white p-4 shadow-hard-sm">
      <p className="font-mono text-xs text-ink/70 uppercase">{label}</p>
      <p className="font-mono text-2xl font-bold">{value}</p>
    </div>
  )
}

export default function DashboardAppPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [metrics, setMetrics] = useState(null)
  const [campaigns, setCampaigns] = useState([])
  const [creatives, setCreatives] = useState([])
  const [placements, setPlacements] = useState([])
  const [form, setForm] = useState({
    advertiserId: 'adv_1',
    name: '',
    dailyBudget: 100,
    bidType: 'cpc',
  })

  async function load() {
    setLoading(true)
    setError('')
    try {
      const [m, c, cr, p] = await Promise.all([
        api.metrics(),
        api.campaigns(),
        api.creatives(),
        api.placements(),
      ])
      setMetrics(m)
      setCampaigns(c)
      setCreatives(cr)
      setPlacements(p)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function onCreateCampaign(e) {
    e.preventDefault()
    try {
      await api.createCampaign({
        ...form,
        dailyBudget: Number(form.dailyBudget),
      })
      setForm((v) => ({ ...v, name: '' }))
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="min-h-screen bg-surface px-4 py-8 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-6">
        <header className="border-2 border-ink bg-primary p-6 shadow-hard">
          <h1 className="font-mono text-3xl font-bold uppercase">Ad SDK Control Panel</h1>
          <p className="mt-2 font-sans text-sm">
            Connected to backend API for publisher, advertiser, and admin views.
          </p>
        </header>

        {error ? <div className="border-2 border-red-700 bg-red-100 p-3 font-mono text-sm">{error}</div> : null}

        {loading || !metrics ? (
          <div className="font-mono text-sm">Loading dashboard data...</div>
        ) : (
          <>
            <section className="grid gap-4 md:grid-cols-5">
              <Stat label="Impressions" value={metrics.impressions} />
              <Stat label="Clicks" value={metrics.clicks} />
              <Stat label="CTR %" value={metrics.ctr} />
              <Stat label="Publisher Earnings $" value={metrics.estimatedEarnings} />
              <Stat label="Advertiser Spend $" value={metrics.spend} />
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <div className="border-2 border-ink bg-white p-4 shadow-hard-sm">
                <h2 className="mb-3 font-mono text-lg font-bold uppercase">Campaigns</h2>
                <ul className="space-y-2 text-sm">
                  {campaigns.map((campaign) => (
                    <li key={campaign.id} className="border-2 border-ink bg-surface p-2">
                      <p className="font-mono font-bold">{campaign.name}</p>
                      <p className="font-mono text-xs">
                        {campaign.bidType.toUpperCase()} | ${campaign.dailyBudget}/day
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-ink bg-white p-4 shadow-hard-sm">
                <h2 className="mb-3 font-mono text-lg font-bold uppercase">Creatives</h2>
                <ul className="space-y-2 text-sm">
                  {creatives.map((creative) => (
                    <li key={creative.id} className="border-2 border-ink bg-surface p-2">
                      <p className="font-mono font-bold">{creative.headline}</p>
                      <p className="font-mono text-xs uppercase">{creative.kind}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-ink bg-white p-4 shadow-hard-sm">
                <h2 className="mb-3 font-mono text-lg font-bold uppercase">Placements</h2>
                <ul className="space-y-2 text-sm">
                  {placements.map((placement) => (
                    <li key={placement.id} className="border-2 border-ink bg-surface p-2">
                      <p className="font-mono font-bold">{placement.name}</p>
                      <p className="font-mono text-xs">{placement.sitePath}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="border-2 border-ink bg-white p-4 shadow-hard-sm">
              <h2 className="mb-3 font-mono text-lg font-bold uppercase">Create Campaign</h2>
              <form className="grid gap-3 md:grid-cols-4" onSubmit={onCreateCampaign}>
                <input
                  className="border-2 border-ink px-3 py-2 font-mono text-sm"
                  placeholder="Campaign name"
                  value={form.name}
                  onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
                  required
                />
                <input
                  className="border-2 border-ink px-3 py-2 font-mono text-sm"
                  type="number"
                  min="1"
                  value={form.dailyBudget}
                  onChange={(e) => setForm((v) => ({ ...v, dailyBudget: e.target.value }))}
                  required
                />
                <select
                  className="border-2 border-ink px-3 py-2 font-mono text-sm"
                  value={form.bidType}
                  onChange={(e) => setForm((v) => ({ ...v, bidType: e.target.value }))}
                >
                  <option value="cpc">CPC</option>
                  <option value="cpm">CPM</option>
                </select>
                <button className="border-2 border-ink bg-primary px-3 py-2 font-mono text-sm font-bold shadow-hard-sm">
                  Save
                </button>
              </form>
            </section>
          </>
        )}
      </div>
    </main>
  )
}

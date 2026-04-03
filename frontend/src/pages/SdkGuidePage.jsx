const snippet = `<script>
  window.AdSdk.mount({
    workerBase: 'https://your-worker.workers.dev',
    placementId: 'pl_1',
    selector: '#ad-slot'
  });
</script>`

export default function SdkGuidePage() {
  return (
    <main className="min-h-screen bg-surface px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="border-2 border-ink bg-primary p-6 shadow-hard">
          <h1 className="font-mono text-3xl font-bold uppercase">Publisher SDK Guide</h1>
          <p className="mt-2 text-sm">
            Lightweight vanilla JS SDK. Host `publisher-sdk.js` from your Worker/Pages domain.
          </p>
        </header>

        <section className="border-2 border-ink bg-white p-6 shadow-hard-sm">
          <h2 className="mb-2 font-mono text-lg font-bold uppercase">1. Add slot</h2>
          <code className="block whitespace-pre-wrap bg-code-bg p-3 text-xs">{`<div id="ad-slot"></div>`}</code>
        </section>

        <section className="border-2 border-ink bg-white p-6 shadow-hard-sm">
          <h2 className="mb-2 font-mono text-lg font-bold uppercase">2. Load SDK</h2>
          <code className="block whitespace-pre-wrap bg-code-bg p-3 text-xs">
            {`<script src="https://your-worker.workers.dev/sdk/publisher-sdk.min.js" defer></script>`}
          </code>
        </section>

        <section className="border-2 border-ink bg-white p-6 shadow-hard-sm">
          <h2 className="mb-2 font-mono text-lg font-bold uppercase">3. Mount ad</h2>
          <code className="block whitespace-pre-wrap bg-code-bg p-3 text-xs">{snippet}</code>
        </section>
      </div>
    </main>
  )
}

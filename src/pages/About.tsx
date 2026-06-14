export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">About This Project</h1>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">What This Is</h2>
        <p>
          A comprehensive, independently collected dataset of every World Bank project
          in India from 1949 to the present, combined with a Marxist analytical framework
          for understanding the political economy of multilateral lending. The dataset
          contains 1,113 projects and 26,704 associated documents — loan agreements,
          appraisal reports, implementation completion reports, and more.
        </p>
      </section>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Data Sources</h2>
        <p>All data is collected programmatically from the World Bank's public APIs:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Projects API</strong> —{' '}
            <code className="text-xs bg-stone-800 px-1 py-0.5 rounded">search.worldbank.org/api/v3/projects</code>
            — all projects with countryshortname=India
          </li>
          <li>
            <strong>Documents API (WDS)</strong> —{' '}
            <code className="text-xs bg-stone-800 px-1 py-0.5 rounded">search.worldbank.org/api/v3/wds</code>
            — all linked documents for each project
          </li>
        </ul>
      </section>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Technical Architecture</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Database:</strong> DuckDB (~300MB) with full relational schema</li>
          <li><strong>Frontend:</strong> React + Vite + TypeScript + Tailwind CSS, Cloudflare Pages</li>
          <li><strong>Charts:</strong> Recharts for data visualisation</li>
          <li><strong>Data pipeline:</strong> Python, parallel API fetching, nightly refresh capable</li>
        </ul>
      </section>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Analytical Framework</h2>
        <p>
          The commentary on this site adopts an explicitly Marxist analytical framework.
          This means reading the data through the lens of:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Capital accumulation and surplus extraction</li>
          <li>Core-periphery relations and dependency theory</li>
          <li>Structural adjustment and neoliberal policy transmission</li>
          <li>The internationalisation of capital through multilateral institutions</li>
          <li>Primitive accumulation and the commodification of public goods</li>
        </ul>
        <p>
          This framework is stated openly so that readers can evaluate the analysis on its
          own terms. We reject the myth of value-neutral development economics and make no
          apology for doing so.
        </p>
      </section>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Limitations & Caveats</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>The World Bank's API v3 returns a compact record for each project. Some fields
          (borrower, implementing agency, lending instrument) are only available in v2 and
          are not fully populated in this dataset.</li>
          <li>Financial figures are in nominal USD as reported by the Bank. No inflation
          adjustment has been applied, which understates the real value of older projects.</li>
          <li>Project status and implementation quality are not systematically tracked — our
          dataset captures approval and commitment data, not on-the-ground outcomes.</li>
          <li>Documents are linked at the project level; some documents may be missing
          due to API rate limits or incomplete indexing by the World Bank's WDS.</li>
        </ul>
      </section>

      <section className="prose prose-invert max-w-none space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Credits</h2>
        <p>
          Built by <strong>CashlessConsumer</strong> as part of ongoing research into global
          financial infrastructure, digital public infrastructure, and the political economy
          of development. Built with Zo Computer, DuckDB, Python, and Cloudflare Pages.
        </p>
      </section>
    </div>
  )
}

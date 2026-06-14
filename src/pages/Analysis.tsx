const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="prose prose-invert max-w-none">
    <h2 className="text-xl font-semibold text-red-400 mb-4">{title}</h2>
    {children}
  </section>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="bg-stone-900/50 border border-stone-800 rounded-lg px-4 py-3 text-center">
    <div className="text-lg font-bold text-red-400">{value}</div>
    <div className="text-xs text-stone-500 mt-0.5">{label}</div>
  </div>
);

export default function Analysis() {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold mb-3">A Marxist Reading of World Bank Lending in India</h1>
        <p className="text-stone-400 text-sm">
          Data-grounded analysis of structural adjustment, primitive accumulation, and the
          political economy of multilateral lending in India (1949–2026).
        </p>
      </div>

      {/* Key data points */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 not-prose">
        <Stat value="$152B" label="Total commitments (known)" />
        <Stat value="1,113" label="Projects since 1949" />
        <Stat value="26,704" label="Associated documents" />
        <Stat value="77 yrs" label="Continuous presence" />
      </div>

      <Section title="1. Scale and Continuity: Never a Neutral Actor">
        <p>
          The World Bank has financed 1,113 projects in India since 1949 — not one year has passed
          without active Bank involvement. This uninterrupted 77-year presence is not accidental.
          It reflects the Bank's structural role in integrating India into global circuits of
          capital accumulation. The $152 billion in known commitments represents not aid, but
          a systematic channel for surplus transfer — loans extended by Northern-dominated
          institutions to a peripheral state, carrying interest, conditionalities, and ideological
          embeddedness.
        </p>
        <p>
          The post-1991 acceleration is the clearest signal: prior to structural adjustment,
          lending was concentrated in agriculture and infrastructure for import-substitution
          industrialisation. After 1991, the portfolio shifted toward financial sector reform,
          deregulation, trade liberalisation, and public sector restructuring. The data confirms
          that the Bank's lending pattern mirrors the broader neoliberal turn — not merely a
          response to "development needs" but an active instrument of policy transmission.
        </p>
      </Section>

      <Section title="2. Infrastructure as Accumulation Strategy">
        <p>
          Power, transport, and irrigation account for the largest share of Bank lending by
          sector. On the surface, these are "apolitical" infrastructure investments. But a
          Marxist analysis reveals a dual logic. First, infrastructure projects create the
          physical conditions for capital accumulation — roads for commodity circulation,
          power for industrial production, irrigation for agrarian surplus extraction. Second,
          they open new terrains for private investment: World Bank-funded infrastructure
          routinely includes conditions that mandate or incentivise private-sector participation,
          deregulating tariff structures and privatising state utilities.
        </p>
        <p>
          The Bank's own project documents — 26,704 of them, now in our database — are
          revealing. Loan agreements, appraisal reports, and implementation completion reports
          frequently cite "private sector participation," "cost recovery," and "commercial
          viability" as explicit objectives. These are not technical terms; they are the
          vocabulary of accumulation by dispossession, where public goods are transformed into
          commodities and social services become sites of profit extraction.
        </p>
      </Section>

      <Section title="3. Structural Adjustment by Other Means">
        <p>
          India's 1991 balance-of-payments crisis is well-known as the pivot point for
          liberalisation. But the World Bank's role was not merely reactive. The Bank had been
          preparing the ground since the 1980s through sectoral adjustment loans — notably in
          agriculture, industry, and finance — that incrementally dismantled state controls and
          subsidies. Our dataset shows a marked increase in "Program-for-Results" and
          "Development Policy Financing" instruments in the 1990s and 2000s — lending categories
          explicitly tied to policy conditionality rather than project investment.
        </p>
        <p>
          This is structural adjustment by other means: instead of the blunt IMF-style
          conditionalities of the 1980s, the Bank deployed sector-specific loans that tied
          disbursement to the passage of laws, tariff revisions, and regulatory changes. Each
          tranche release was a lever for policy reform, and the cumulative effect was the
          systematic dismantling of the developmental state — a textbook case of what Marxists
          call the "internationalisation of capital" mediated by multilateral institutions.
        </p>
      </Section>

      <Section title="4. The Borrower Trap: Sovereignty and Indebtedness">
        <p>
          The World Bank's lending operations reproduce India's peripheral position in the
          global economy. Loan repayments constitute a net transfer of value from India to
          the Bank's wealthy shareholders — primarily the United States, Japan, Germany,
          the United Kingdom, and France. Every dollar repaid is surplus value extracted
          from Indian labour that could have been deployed for domestic social reproduction.
        </p>
        <p>
          This is compounded by the Bank's weighted voting system, where borrower countries
          have minimal say in lending policy while creditor nations dictate terms. India,
          despite being the Bank's largest borrower by cumulative volume, holds less than
          3% of voting power at IBRD. The lending relationship is thus structurally
          undemocratic: a peripheral state borrowing on terms set by the core, with
          conditionalities that reinforce the very dependencies the loans purport to solve.
        </p>
        <p>
          The data confirms this pattern: projects with explicit "institutional reform"
          or "regulatory harmonisation" objectives cluster in sectors where foreign capital
          has the most to gain — financial services, insurance, intellectual property,
          and extractive industries. The World Bank does not merely finance development;
          it finances the integration of India's economy into a global system where the
          rules are written by and for capital in the core countries.
        </p>
      </Section>

      <Section title="5. Documents as Ideological Infrastructure">
        <p>
          The 26,704 documents in our database — loan agreements, project appraisals,
          implementation reports, environmental assessments — are not mere bureaucratic
          artefacts. They are the textual infrastructure of neoliberal governance. Each
          document encodes a specific worldview: that development is measurable in dollar
          disbursements, that "efficiency" is synonymous with privatisation, that "risk"
          is primarily about capital exposure rather than social harm.
        </p>
        <p>
          A critical reading of these documents reveals a consistent depoliticisation of
          development. Structural constraints — class relations, imperialist dynamics,
          historical exploitation — are rendered invisible. Instead, "poverty" is framed as
          a technical problem requiring "good governance" and "private sector solutions."
          The documents rarely mention the word "capitalism." They never mention "imperialism."
          Yet every page is inscribed with the logic of both.
        </p>
      </Section>

      <Section title="6. Conclusion: Beyond 'Development'">
        <p>
          The World Bank's 77-year presence in India cannot be understood as development
          assistance. It is, and has always been, an instrument of capitalist integration —
          a mechanism for managing the contradictions of accumulation on a world scale.
          The $152 billion in loans produced roads, dams, and power plants, but also debt
          dependency, policy subordination, and the erosion of public capacity. The 26,704
          documents in our archive testify not to the Bank's successes but to the immense
          bureaucratic apparatus required to sustain the fiction that multilateral lending
          is a neutral tool of poverty reduction.
        </p>
        <p>
          Our dataset is an invitation: ground the critique of global capitalism in the
          empirical record. Every number in every table is an artifact of class struggle,
          a trace of accumulation, a piece of evidence that another world is not only
          possible but necessary.
        </p>
      </Section>

      <Section title="Methodological Note">
        <p className="text-sm text-stone-400">
          This analysis is informed by the Marxist tradition — particularly dependency theory,
          world-systems analysis, and the political economy of multilateral institutions.
          The data was collected programmatically from the World Bank's public APIs
          (search.worldbank.org/api/v3/projects and wds) covering all projects tagged with
          "India" as the implementing country. Financial figures are in nominal USD as
          reported. The interpretive framework is explicit and should be read as such —
          no claim is made to "neutrality" or "objectivity" in the positivist sense.
          All raw data and source code are available for independent verification.
        </p>
      </Section>
    </div>
  )
}

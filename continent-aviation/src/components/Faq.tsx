import Link from "next/link";

export const faqs = [
  { q: "Does Continent Aviation own or operate aircraft?", a: "No. We coordinate charter enquiries and arrange options through independent aviation operators. The operator named in your quote is responsible for the flight." },
  { q: "Are the operators DGCA approved?", a: "Yes. We arrange charters only through operators approved by India's Directorate General of Civil Aviation (DGCA)." },
  { q: "How does a quote work?", a: "You send an enquiry with your route, date and passengers. We check with the operator and send you a private quote on a link only you hold, valid for 48 hours." },
  { q: "Who do I pay, and when is a charter confirmed?", a: "No payment is taken on this website. You pay the operator directly, and nothing is booked until the operator confirms it to you." },
  { q: "Can you arrange helicopter transfers?", a: "Yes, where a suitable landing site and the required permissions are in place. The operator confirms feasibility, including weather and daylight, before any quote is issued." },
  { q: "What does a charter cost?", a: "It depends on the route, aircraft, dates, waiting time and airport charges, so we do not publish fixed prices. The operator's price is confirmed in your quote." },
  { q: "Are the aircraft on your fleet page always available?", a: "No. The fleet shows aircraft types we can arrange through our operators. Availability, cabin configuration and capacity are confirmed by the operator for your dates." },
];

/** Plain-language answers, also published as FAQ structured data. Uses native disclosure elements, so it works without scripts. */
export function Faq() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="bg-white py-16 text-midnight md:py-24" aria-labelledby="faq-h">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <p className="eyebrow !text-[#0b6fb3]">Questions</p>
          <h2 id="faq-h" className="h2 mt-3 !text-midnight">Good to know before you enquire.</h2>
          <Link href="/how-we-quote" className="link-arrow mt-6 !text-[#0b6fb3]">How we quote</Link>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-[#0b6fb3]/15 py-5 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[1.35rem] leading-snug marker:content-none focus-visible:outline-2 focus-visible:outline-[#0b6fb3]">
                {f.q}
                <span aria-hidden="true" className="text-[#0b6fb3] transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-grey-deep">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}

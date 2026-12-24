import { BRAND, RouteId } from '../data/brand';

type PolicyRoute = 'privacy' | 'terms' | 'returns';

interface LegalPageProps {
  policy: PolicyRoute;
  onNavigate: (route: RouteId) => void;
}

const POLICY_TABS: { id: PolicyRoute; label: string }[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'returns', label: 'Returns, Cancellation & Warranty' },
];

export function LegalPage({ policy, onNavigate }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Policy Switcher Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-cream-border pb-6">
        {POLICY_TABS.map((tab) => {
          const active = policy === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tab.id);
              }}
              aria-current={active ? 'page' : undefined}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-walnut text-cream font-semibold'
                  : 'bg-cream-surface text-walnut-soft border border-cream-border hover:bg-cream-deep/70'
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </div>

      {policy === 'privacy' && (
        <article className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-walnut-soft">
          <header>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              Customer Data Protection
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-walnut-muted">
              Effective Date: January 1, 2026 · Applicable to {BRAND.name}, Dhanbad, Jharkhand
            </p>
          </header>

          <p>
            {BRAND.name} (“we”, “our”, “workshop”) respects the privacy of every homeowner and
            commercial buyer who browses our catalog, saves items in their shopping bag, or places
            an order via WhatsApp or in person at our Nichitpur Township, Tetulmari workshop. This
            policy conforms with applicable Indian data protection standards under the Information
            Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
          </p>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              1. Information We Collect
            </h2>
            <p>
              We only collect contact and order details you voluntarily provide when submitting a
              WhatsApp order, custom design brief, or contact form—specifically your full name,
              mobile/WhatsApp number, email address (optional), delivery address in Dhanbad or
              Jharkhand, and furniture dimension notes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              2. Browser Storage (Local Cart Data)
            </h2>
            <p>
              Your shopping bag selections and quantities are stored locally on your own device
              using browser <code>localStorage</code> so your list remains intact across reloads. We
              do not run third-party advertising trackers or sell browsing profiles.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              3. How We Use Your Details & WhatsApp Communications
            </h2>
            <p>
              When you click “Order on WhatsApp” or “Send Structured Inquiry on WhatsApp”, your
              order summary opens directly in WhatsApp addressed to our verified workshop line (
              {BRAND.phoneDisplay}). We use these details solely to prepare GST/workshop invoices,
              coordinate timber inspection visits, schedule home measurements, dispatch delivery
              vehicles, and honor your 10-year termite warranty records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              4. Data Sharing & Security
            </h2>
            <p>
              We never sell, rent, or trade customer contact lists to brokers or telemarketers.
              Delivery addresses and phone numbers are shared strictly with our in-house Tetulmari
              delivery crew or vetted Jharkhand transport partners fulfilling your shipment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              5. Your Rights & Grievance Contact
            </h2>
            <p>
              You may request a copy, correction, or deletion of your inquiry records at any time by
              emailing{' '}
              <a href={BRAND.emailHref} className="font-semibold text-teak underline underline-offset-2">
                {BRAND.email}
              </a>{' '}
              or calling{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-teak tabular-nums">
                {BRAND.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </article>
      )}

      {policy === 'terms' && (
        <article className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-walnut-soft">
          <header>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              Workshop Agreement
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
              Terms & Conditions
            </h1>
            <p className="mt-2 text-xs text-walnut-muted">
              Effective Date: January 1, 2026 · Jurisdiction: Courts of Dhanbad, Jharkhand
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              1. Natural Solid Wood Grain & Shade Variations
            </h2>
            <p>
              Every piece crafted by {BRAND.name} uses 100% genuine solid Sheesham, Burma Teak, or
              Sagwan timber—never printed synthetic laminates. Natural grain waves, mineral
              streaks, tiny pin knots, and subtle warm shade differences between planks are
              authentic hallmarks of real hardwood and do not constitute defects.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              2. Pricing, Advance Deposits & Payment Terms
            </h2>
            <p>
              All catalog prices are quoted in Indian Rupees (₹ INR) at direct Tetulmari workshop
              rates. Ready-stock items require a 25% booking confirmation; made-to-order and bespoke
              custom studio commissions require a 40% advance deposit prior to timber cutting. The
              remaining balance is payable upon quality inspection before dispatch or at the time
              of in-home assembly via UPI, bank transfer, or cash.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              3. Delivery Timelines in Dhanbad & Nearby Areas
            </h2>
            <p>
              In-stock pieces dispatch within 3–5 working days across Dhanbad (Tetulmari, Saraidhela,
              Hirapur, Bank More, Bartand, Katras, Govindpur, Jharia). Made-to-order pieces require
              10–20 working days depending on carving intricacy and seasonal humidity curing.
              Complimentary local delivery and assembly apply on orders of ₹25,000 and above within
              Dhanbad municipal limits; outstation transport to Bokaro, Giridih, Hazaribagh, Ranchi,
              or Asansol is quoted transparently at actuals.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              4. Access & Staircase Clearance
            </h2>
            <p>
              Customers are requested to confirm elevator dimensions, doorway widths, and staircase
              turns prior to dispatch for large solid-wood wardrobes, king beds, and 6-seater tables.
              Modular knockdown joinery can be planned in advance upon request at zero extra fee.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              5. Warranty & Care Compliance
            </h2>
            <p>
              Our 10-year termite and wood-borer warranty applies strictly to indoor residential or
              office furniture kept away from standing water, damp leaking walls, or prolonged direct
              outdoor rain exposure.
            </p>
          </section>
        </article>
      )}

      {policy === 'returns' && (
        <article className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-walnut-soft">
          <header>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              Buyer Protection & After-Sales Care
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
              Returns, Cancellation & Warranty Policy
            </h1>
            <p className="mt-2 text-xs text-walnut-muted">
              Effective Date: January 1, 2026 · {BRAND.name}, Tetulmari, Dhanbad
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              1. Open-Box Transit Inspection at Delivery
            </h2>
            <p>
              Every shipment delivered by our crew is unboxed and assembled in your presence. If you
              notice any transit scratch, chipped corner, or structural wobble at handover, report it
              immediately on the delivery slip or via WhatsApp ({BRAND.phoneDisplay}) with photos.
              We perform on-site polish touch-up or bring the piece back to our Tetulmari workshop
              for full rectification at zero cost to you.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              2. 7-Day Manufacturing Defect Support
            </h2>
            <p>
              Standard catalog items carry a 7-day post-delivery support window for verified
              manufacturing defects (such as misaligned drawers, faulty hydraulic pistons, or
              hardware issues). Depending on the issue, our carpenter will visit your Dhanbad home
              within 48 hours to repair, replace the affected component, or exchange the unit.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              3. Order Cancellation Rules
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Standard Catalog Orders:</strong> Eligible for a 100% refund of advance
                deposit if cancelled within 48 hours of booking and before timber cutting begins.
              </li>
              <li>
                <strong>Custom Studio Commissions:</strong> Because bespoke pieces are cut to your
                unique room measurements and finish, cancellations requested after raw timber
                cutting has begun incur a deduction covering actual wood milled and labor completed.
              </li>
              <li>
                <strong>Approved Refunds:</strong> Processed via UPI or bank transfer within 5–7
                working days.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              4. 10-Year Termite & Borer Warranty Coverage
            </h2>
            <p>
              All kiln-seasoned solid Sheesham, Burma Teak, and Sagwan furniture carries a written
              10-year warranty against termite and powder-post borer infestation as well as major
              mortise-and-tenon structural joint failure under normal household use. Simply present
              your original workshop invoice or WhatsApp order confirmation to claim free timber
              treatment, structural repair, or plank replacement.
            </p>
            <p className="text-xs text-walnut-muted">
              Note: Normal wear on upholstery fabric, glass tops, scratches from sharp objects, or
              moisture swelling caused by flooded floors are excluded from warranty coverage, though
              paid lifetime refurbishment and repolishing are always available from our workshop.
            </p>
          </section>
        </article>
      )}

      {/* Shared Help Card */}
      <div className="mt-12 rounded-xl border border-cream-border bg-cream-surface/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-serif text-lg font-semibold text-walnut">
            Questions About an Order or Warranty Claim?
          </p>
          <p className="mt-0.5 text-xs text-walnut-muted">
            {BRAND.address} · {BRAND.phoneDisplay} · {BRAND.email}
          </p>
        </div>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="rounded-lg bg-walnut px-5 py-2.5 text-xs font-semibold text-cream hover:bg-walnut-soft transition-colors whitespace-nowrap shrink-0 text-center"
        >
          Contact Workshop Desk
        </a>
      </div>
    </div>
  );
}

import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { Notice } from '../ui/Notice'
import { formatPrice, plans } from '../../data/plans'
import { cn } from '../../lib/utils'

type BillingPeriod = 'monthly' | 'annual'

export function PricingSection() {
  const [billing, setBilling] = useState<BillingPeriod>('annual')

  return (
    <section id="packages" className="scroll-mt-28 border-y border-line bg-smoke py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="meta">Subscription packages</p>
            <h2 className="display-2 mt-4 text-ink">Choose a clear starting point.</h2>
            <p className="mt-4 text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
              Five service engagements build from foundational awareness to governance, risk
              visibility and executive oversight. The scope and inclusions stay the same whichever
              billing period you choose.
            </p>
          </div>

          <div
            aria-label="Billing period"
            className="inline-flex w-fit border border-line bg-white p-1"
            role="group"
          >
            {(['monthly', 'annual'] as const).map((period) => {
              const selected = billing === period
              return (
                <button
                  key={period}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setBilling(period)}
                  className={cn(
                    'px-4 py-2.5 text-xs font-semibold transition-colors',
                    selected ? 'bg-ink text-white' : 'text-muted hover:text-ink',
                  )}
                >
                  {period === 'monthly' ? 'Monthly' : 'Annually'}
                  {period === 'annual' ? (
                    <span className="ml-1.5 text-brand" aria-label="discounted commitment">
                      · Save
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5 lg:mt-14">
          {plans.map((plan, index) => {
            const isAnnual = billing === 'annual'
            const price = isAnnual ? plan.price : plan.monthlyPrice
            return (
              <article
                key={plan.slug}
                className={cn(
                  'flex flex-col border bg-white p-5',
                  index === 2 ? 'border-brand shadow-[0_8px_30px_rgba(225,27,44,0.08)]' : 'border-line',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-ink">{plan.name}</h3>
                  </div>
                  {index === 2 ? (
                    <span className="border border-brand/25 bg-brand-soft px-2 py-1 text-[9px] font-mono uppercase tracking-[0.1em] text-brand">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{plan.purpose}</p>
                <p className="mt-6 font-mono text-2xl tracking-[-0.04em] text-ink">
                  {formatPrice(price)}
                  <span className="ml-1 font-sans text-[10px] uppercase tracking-[0.08em] text-muted">
                    / {isAnnual ? 'year' : 'month'}
                  </span>
                </p>
                {isAnnual ? (
                  <p className="mt-2 text-[11px] font-medium text-brand">
                    Save {formatPrice(plan.annualSavings)} vs monthly billing
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] text-muted">20% premium for monthly flexibility</p>
                )}
                <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                  {plan.summary}
                </p>
                <details className="group mt-5 border-t border-line pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    View inclusions
                    <ChevronDown className="h-4 w-4 text-brand transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="mt-4 space-y-2.5">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-[11px] leading-relaxed text-ink/75">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
                    <span className="font-semibold text-ink">Not included: </span>
                    {plan.excludes}
                  </p>
                </details>
                <ButtonLink to={`/contact?plan=${plan.slug}`} variant="secondary" showArrow className="mt-6 w-full">
                  Request engagement
                </ButtonLink>
              </article>
            )
          })}
        </div>

        <Notice className="mt-8" tone="neutral">
          <span className="font-semibold text-ink">Commercial note. </span>
          Prices are published for information and do not constitute a binding offer. Technical
          assessments require written authorisation and an agreed scope. Additional assets and work
          outside a package require a separate quotation.
        </Notice>
      </div>
    </section>
  )
}

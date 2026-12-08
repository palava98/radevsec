import { Check, Minus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ArrowLink } from '../components/ui/ArrowLink'
import { CtaSection } from '../components/ui/CtaSection'
import { Eyebrow } from '../components/ui/Eyebrow'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { values } from '../data/content'
import seoData from '../data/seo.json'

const seo = seoData.about

export function AboutPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
         index="02"
        label="About RADEVSEC"
        title="Professional security, proprietary technology, measurable progress."
        intro="RadevSec combines professional cybersecurity services, proprietary software and measurable security management to help businesses strengthen their security posture."
        aside={
          <dl className="grid grid-cols-2 gap-4 border-t border-line pt-4">
            <div>
              <dt className="meta">Base</dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">Cameroon</dd>
            </div>
            <div>
              <dt className="meta">Focus</dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Services and annual subscriptions
              </dd>
            </div>
          </dl>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Who we are"
            title="Security advice should be useful before it is impressive."
            description="Our purpose is to help organisations make informed security decisions — not to sell complexity or create dependence on unnecessary tools."
          />

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="space-y-4 text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
                <p>
                  RadevSec helps organisations understand their exposure, protect digital
                  infrastructure and make better security decisions. Services cover assessments,
                  awareness, cloud security, incident response, threat intelligence and governance
                  support.
                </p>
                <p>
                  Our differentiation is the connection between hands-on security work, software
                  that supports it and management information that makes progress easier to see.
                </p>
              </div>

              <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <Eyebrow>Mission</Eyebrow>
                    <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink">
                     Make cybersecurity clearer, more practical and easier to improve.
                   </p>
                </div>
                <div>
                  <Eyebrow>Vision</Eyebrow>
                    <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink">
                     Help businesses build stronger, measurable cyber resilience.
                   </p>
                </div>
              </div>

              <ArrowLink to="/approach" className="mt-8">
                How we deliver engagements
              </ArrowLink>
            </div>

            <figure className="lg:col-span-5">
              <div className="border-t-2 border-brand">
                <picture>
                  <img
                    src="/images/about-team.webp"
                    alt="Professionals collaborating around a table in a bright office"
                    width={2000}
                    height={1125}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </picture>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section id="founder" className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <img
                src="/images/founder-ryan-fonyam-asaah.webp"
                alt="Ryan Fonyam Asaah, Founder and CEO of RadevSecurity."
                width={1440}
                height={2560}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[center_28%]"
              />
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="meta">Founder profile</p>
              <h2 className="display-2 mt-4 text-ink">Meet Our Founder</h2>
              <p className="mt-5 text-xl font-semibold text-ink">Ryan Fonyam Asaah</p>
              <p className="mt-1 text-sm font-medium text-brand">
                Founder &amp; CEO, RadevSecurity (RadevSec)
              </p>
              <div className="mt-6 space-y-4 text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
                <p>
                  Ryan Fonyam Asaah is the Founder and CEO of RadevSecurity (RadevSec), with a
                  professional background in cybersecurity and hands-on experience in security
                  operations, threat analysis, vulnerability management, and security
                  infrastructure.
                </p>
                <p>
                  His approach to cybersecurity is rooted in practical experience: understanding
                  real-world security risks, identifying weaknesses, and developing actionable
                  measures to strengthen organizational security.
                </p>
                <p>
                  He founded RadevSecurity with the vision of helping businesses take a more
                  proactive and structured approach to cybersecurity, combining technical
                  expertise, responsible security practices, and solutions aligned with each
                  client's needs.
                </p>
                <p>
                  Ryan believes effective cybersecurity is not simply about deploying tools. It
                  requires informed decisions, continuous improvement, accountability, and a
                  commitment to protecting the people, systems, and information businesses depend
                  on.
                </p>
                <p>
                  As CEO, he leads RadevSecurity's strategic direction and is committed to building
                  a company recognized for professionalism, practical expertise, and client trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
             index="03"
            label="Values"
            title="The standards we hold ourselves to."
            description="These values shape how engagements are scoped, delivered and reported."
          />

          <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {values.map((value, index) => (
              <div key={value.name} className="border-t border-ink/15 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
                    {value.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-[1.7] text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white lg:py-28">
        <div className="container-page">
          <SectionHeading
             index="04"
            label="Operating context"
            title="Built for the realities of Cameroonian business."
            description="Our advice has to work in the environment an organisation actually operates, not in an idealised one."
            tone="dark"
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <blockquote className="border-l-2 border-brand pl-6 sm:pl-8 lg:col-span-7">
              <p className="font-serif text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.45] text-white/90">
                “Our services are tailored for the realities of businesses in Cameroon — from
                intermittent power and limited IT infrastructure to common gaps in cybersecurity
                awareness. RADEVSEC helps organisations strengthen their security posture while
                accounting for these operational challenges.”
              </p>
            </blockquote>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="meta text-white/35">What this means in practice</p>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {[
                  'Assessments planned around available infrastructure and connectivity.',
                  'Recommendations that account for power continuity and operational constraints.',
                  'Awareness content grounded in the threats employees encounter.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-relaxed text-white/65">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/40">
                We do not claim to guarantee uninterrupted business operations. The objective is
                to reduce avoidable risk within the conditions an organisation operates in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
             index="05"
            label="Our position"
            title="Evidence before appearance."
            description="Trust in a security provider should come from clear work, not decoration. This principle governs what appears on this website."
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="meta">What we publish</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {[
                  'Service scope, inclusions and exclusions',
                  'Annual and monthly prices in USD',
                  'Known limitations and dependencies',
                  'Contact routes that work',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-sm text-ink/80">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="meta">What we avoid</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {[
                  'Invented client stories or logos',
                  'Unverified certifications or partnerships',
                  'Performance statistics without evidence',
                  'Claims of 24/7 coverage or guaranteed response',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-sm text-muted">
                    <Minus aria-hidden="true" className="h-4 w-4 shrink-0 text-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 border-l-2 border-brand pl-5 font-serif text-xl italic leading-snug text-ink/70">
            If a claim cannot be supported, it does not belong on this website.
          </p>
        </div>
      </section>

      <CtaSection
         index="06"
        eyebrow="Work with RADEVSEC"
        title="Start with a clear conversation."
        description="Tell us about your organisation, your current concerns and the constraints you work within. We will use that conversation to establish whether a scoped engagement makes sense."
        secondaryLabel="Explore Our Services"
      />
    </>
  )
}

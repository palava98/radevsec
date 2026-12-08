import fs from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const templatePath = path.join(dist, 'index.html')
const seo = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'seo.json'), 'utf8'))

const routes = Object.values(seo)

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function headFor(page) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const canonical = `https://www.radev.online${page.path === '/' ? '/' : page.path}`
  const robots = page.noindex ? 'noindex, nofollow' : 'index, follow'
  const type = page.ogType || 'website'
  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="RADEVSEC" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="https://www.radev.online/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="RADEVSEC — Protecting Your Business, Securing Your Future." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://www.radev.online/og-image.png" />
     <meta name="robots" content="${robots}" />
     <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","@id":"https://www.radev.online/#organization","name":"RadevSec","url":"https://www.radev.online","logo":"https://www.radev.online/brand/radevsec-logo.png","email":"mailto:info@radev.online","telephone":"+237682797217","description":"RadevSec combines professional cybersecurity services, proprietary software and measurable security management.","areaServed":{"@type":"Country","name":"Cameroon"}}</script>
     <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","@id":"https://www.radev.online/#website","name":"RadevSec","url":"https://www.radev.online","publisher":{"@id":"https://www.radev.online/#organization"}}</script>`
}

const navigation = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/careers', 'Careers'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact'],
]

const routeContent = {
  '/': {
    h1: 'Cybersecurity services that help businesses stay secure.',
    intro:
      'RadevSec provides practical cybersecurity services, assessments and security guidance to help organisations identify risks, strengthen their security posture and build cyber resilience.',
    sections: [
      ['Cybersecurity services for businesses', 'Explore security assessments, awareness training, cloud security, incident response, threat intelligence and risk management support.', '/services', 'Explore cybersecurity services'],
      ['A clear, evidence-led approach', 'Engagements are scoped in writing, carried out within agreed boundaries and reported in language technical and management teams can use.', '/approach', 'See our cybersecurity approach'],
      ['The Person Behind RadevSecurity', 'RadevSecurity was founded by Ryan Fonyam Asaah, Founder & CEO, to help businesses strengthen cybersecurity through practical expertise and responsible security practices.', '/about#founder', 'Meet Our Founder'],
    ],
  },
  '/about': {
    h1: 'Professional security, proprietary technology, measurable progress.',
    intro:
      'RadevSec helps organisations understand their exposure, protect digital infrastructure and make better security decisions through practical cybersecurity work.',
    sections: [
      ['Our purpose', 'Our purpose is to make cybersecurity clearer, more practical and easier to improve for businesses in Cameroon and beyond.', '/approach', 'Learn how we work'],
      ['Our operating principles', 'We value evidence, confidentiality, defined scope and recommendations that account for the environment an organisation actually operates.', '/services', 'View our services'],
      ['Meet Our Founder', 'Ryan Fonyam Asaah is the Founder & CEO of RadevSecurity (RadevSec). His approach is rooted in practical cybersecurity experience and actionable measures for real-world risks.', '/about#founder', 'Read the founder profile'],
    ],
  },
  '/services': {
    h1: 'Security services, scoped and reported with care.',
    intro:
      'RadevSec offers cybersecurity assessments, security testing, awareness training, cloud security, incident response, threat intelligence and compliance support.',
    sections: [
      ['Assessment and testing', 'Vulnerability assessment and penetration testing help organisations understand weaknesses within an agreed scope. Endpoint and network monitoring supports visibility into security events.', '/services#vulnerability-assessment-penetration-testing', 'Explore assessment services'],
      ['Response, resilience and governance', 'Digital forensics, incident response, cloud security, threat intelligence, awareness training and risk assessments address practical business security needs.', '/services#digital-forensics-incident-response', 'Explore response and risk services'],
    ],
  },
  '/careers': {
    h1: 'Build with us. Protect what matters.',
    intro:
      'RadevSec is interested in capable, driven people who want to contribute to cybersecurity services, technology and measurable security management.',
    sections: [
      ['Current opportunities', 'Review the current areas of interest and the skills relevant to joining RadevSec. Applications and expressions of interest are handled through the careers page.', '/careers#opportunities', 'Explore career opportunities'],
      ['How to apply', 'Candidates can use the application form to share their contact details, area of interest and supporting information. Please do not include confidential client information.', '/careers#application', 'Open the application form'],
    ],
  },
  '/insights': {
    h1: 'Cybersecurity insights and resources.',
    intro:
      'RadevSec is preparing practical cybersecurity guidance for businesses and technology professionals. Published resources will appear here when they are ready.',
    sections: [
      ['A useful resource library', 'Future resources will cover security awareness, vulnerability management, business security, cloud security, threat intelligence and risk.', '/contact', 'Discuss a security question'],
    ],
  },
  '/contact': {
    h1: 'Talk to RadevSec about your security priorities.',
    intro:
      'Use the contact form to describe your organisation, the systems involved and the cybersecurity support you need. RadevSec will use the details provided to respond to your enquiry.',
    sections: [
      ['Send a cybersecurity enquiry', 'RadevSec accepts enquiries about assessments, security testing, employee awareness, cloud security, incident response and business security requirements.', '/contact', 'Complete the contact form'],
      ['Explore services first', 'Review the service areas and scope notes before sending an enquiry if you are still deciding what support is appropriate.', '/services', 'Review cybersecurity services'],
    ],
  },
}

function staticDocument(page) {
  const content = routeContent[page.path] || {
    h1: page.title.replace(/\s*\|.*$/, ''),
    intro: page.description,
    sections: [['Continue browsing RadevSec', 'Use the site navigation to explore the available information.', '/', 'Return to the homepage']],
  }
  const links = navigation
    .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)
    .join('')
  const sections = content.sections
    .map(
      ([heading, text, href, label]) =>
        `<section><h2>${heading}</h2><p>${text}</p><p><a href="${href}">${label}</a></p></section>`,
    )
    .join('')

  return `<div id="top">
  <a href="#main-content">Skip to main content</a>
  <header><nav aria-label="Primary navigation"><ul>${links}</ul></nav></header>
  <main id="main-content">
    <article><h1>${content.h1}</h1><p>${content.intro}</p>${sections}</article>
  </main>
  <footer><p>RadevSec provides practical cybersecurity services for organisations.</p>
    <nav aria-label="Footer navigation"><a href="/privacy">Privacy Policy</a> <a href="/cookies">Cookie Policy</a> <a href="/terms">Terms and Conditions</a></nav>
  </footer>
</div>`
}

function render(template, page) {
  const replacement = `<!-- seo:start -->\n${headFor(page)}\n    <!-- seo:end -->`
  return template
    .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, replacement)
    .replace('<div id="root"></div>', `<div id="root">${staticDocument(page)}</div>`)
}

const template = await fs.readFile(templatePath, 'utf8')

for (const page of routes) {
  const cleanPath = page.path.replace(/^\/|\/$/g, '')
  const filename = page.path === '/' ? 'index.html' : `${cleanPath}.html`
  const outputPath = path.join(dist, filename)
  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  const output = render(template, page)
  await fs.writeFile(outputPath, output)
  if (page.path !== '/') {
    const nestedPath = path.join(dist, cleanPath, 'index.html')
    await fs.mkdir(path.dirname(nestedPath), { recursive: true })
    await fs.writeFile(nestedPath, output)
  }
}

const notFound = render(template, {
  path: '/404',
  title: 'Page Not Found | RADEVSEC',
  description: 'The page you requested could not be found on the RADEVSEC website.',
  noindex: true,
})
await fs.writeFile(path.join(dist, '404.html'), notFound)

const publicRoutes = routes.filter((page) => !page.noindex && page.path !== '/')
const lastmod = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.radev.online/</loc><lastmod>${lastmod}</lastmod></url>
${publicRoutes.map((page) => `  <url><loc>https://www.radev.online${page.path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`Generated ${routes.length} route documents, 404.html and sitemap.xml`)

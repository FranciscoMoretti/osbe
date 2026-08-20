import { ArrowRight, Check, Copy, Github, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

const repoUrl = "https://github.com/FranciscoMoretti/osbe"

type ExtensionConfig = {
  displayName: string
  hostPermissions: Array<{ name: string }>
  permissions: Array<{ name: string }>
  remoteCode: {
    used: boolean
  }
  slug: string
  store: {
    storeId?: string
  }
  surface: string
  website: {
    accent: string
    data: string
    description: string
    order: number
    trigger: string
  }
}

type Product = {
  accent: string
  config: ExtensionConfig
  data: string
  description: string
  icon: string
  shortName: string
  trigger: string
}

const configModules = import.meta.glob<ExtensionConfig>(
  "../../../extensions/*/extension.config.json",
  { eager: true, import: "default" }
)
const iconModules = import.meta.glob<string>(
  "../../../extensions/*/assets/icon-source.svg",
  { eager: true, import: "default", query: "?url" }
)

const products: Product[] = Object.entries(configModules)
  .map(([configPath, config]) => {
    const iconPath = configPath.replace(
      "extension.config.json",
      "assets/icon-source.svg"
    )
    const icon = iconModules[iconPath]

    if (!icon) {
      throw new Error(`Missing canonical icon for ${config.slug}`)
    }

    return {
      accent: config.website.accent,
      config,
      data: config.website.data,
      description: config.website.description,
      icon,
      shortName: config.displayName.replace(/^OSBE /, ""),
      trigger: config.website.trigger
    }
  })
  .sort((left, right) => left.config.website.order - right.config.website.order)

const storeItemCount = products.filter(
  (product) => product.config.store.storeId
).length
const storeItemLabel = String(storeItemCount).padStart(2, "0")
const surfaceCount = new Set(products.map((product) => product.config.surface))
  .size
const remoteCodeCount = products.filter(
  (product) => product.config.remoteCode.used
).length

function hostLabel(name: string) {
  if (name === "<all_urls>") return "all sites"

  try {
    return new URL(name).hostname
  } catch {
    return name
  }
}

const principles = [
  {
    code: "01",
    detail: "Every line is public.",
    sample: "github.com/FranciscoMoretti/osbe",
    title: "Source"
  },
  {
    code: "02",
    detail: "Every request is explained.",
    sample: '"activeTab": only after you click',
    title: "Permissions"
  },
  {
    code: "03",
    detail: "Local unless we say otherwise.",
    sample: '"analytics": false',
    title: "Data"
  },
  {
    code: "04",
    detail: "No vague background behaviour.",
    sample: "on click / navigation / named site",
    title: "When it runs"
  }
]

const factoryStages = [
  {
    code: "01",
    detail: "Reduce the idea to one browser problem and one clear outcome.",
    label: "Brief",
    output: "singlePurpose"
  },
  {
    code: "02",
    detail: "Generate the right typed surface with the shared OSBE foundation.",
    label: "Scaffold",
    output: "pnpm new:extension"
  },
  {
    code: "03",
    detail: "Declare access, local data, runtime boundaries, and store facts.",
    label: "Specify",
    output: "extension.config.json"
  },
  {
    code: "04",
    detail:
      "Run validation, available tests, typechecks, and production builds.",
    label: "Verify",
    output: "pnpm check"
  },
  {
    code: "05",
    detail:
      "Package one installable extension with artwork and release inputs.",
    label: "Ship",
    output: "chrome-mv3-prod.zip"
  }
]

const factoryFacts = [
  { label: "extensions", value: products.length },
  { label: "surfaces", value: surfaceCount },
  { label: "store items", value: storeItemCount },
  { label: "remote code", value: remoteCodeCount }
]

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="OSBE home">
      <span className="brand-word">OSBE</span>
      {!compact && (
        <>
          <svg className="brand-node" viewBox="0 0 36 30" aria-hidden="true">
            <circle cx="8" cy="15" r="5" />
            <circle cx="28" cy="5" r="4" />
            <circle cx="28" cy="25" r="4" />
            <path d="m12 13 12-6M12 17l12 6" />
          </svg>
          <span className="brand-expansion">
            Open Source
            <br />
            Browser Extensions
          </span>
        </>
      )}
    </a>
  )
}

function ArrowLink({
  children,
  className = "",
  href
}: {
  children: React.ReactNode
  className?: string
  href: string
}) {
  return (
    <a className={`arrow-link ${className}`} href={href}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <BrandMark />
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={open ? "nav nav-open" : "nav"}>
          <a href="#factory" onClick={() => setOpen(false)}>
            Factory
          </a>
          <a href="#extensions" onClick={() => setOpen(false)}>
            Output
          </a>
          <a href="#principles" onClick={() => setOpen(false)}>
            Standards
          </a>
          <a href="#build" onClick={() => setOpen(false)}>
            Build your own
          </a>
          <a className="github-button" href={repoUrl}>
            <Github aria-hidden="true" />
            View on GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}

function LineGutter() {
  return (
    <div className="line-gutter" aria-hidden="true">
      <span>SRC</span>
      {Array.from({ length: 16 }, (_, index) => (
        <span key={index}>{String(index + 1).padStart(3, "0")}</span>
      ))}
    </div>
  )
}

function IconFan() {
  return (
    <div className="factory-console">
      <div className="factory-console-head" aria-hidden="true">
        <span>OSBE / MONOREPO FACTORY FLOOR</span>
        <span>{storeItemLabel} STORE ITEMS</span>
      </div>
      <div className="icon-fan" aria-label="Five extensions off the OSBE line">
        {products.map((product, index) => (
          <a
            className="fan-item"
            href={`#${product.config.slug}`}
            key={product.config.slug}
            style={
              {
                "--accent": product.accent,
                "--fan-index": index
              } as React.CSSProperties
            }>
            <span className="output-code" aria-hidden="true">
              OUT-{String(index + 1).padStart(2, "0")}
            </span>
            <img src={product.icon} alt="" />
            <span>{product.shortName}</span>
          </a>
        ))}
      </div>
      <div className="factory-console-foot" aria-hidden="true">
        <span>FOCUSED INPUT</span>
        <span>→</span>
        <span>SHARED SYSTEM</span>
        <span>→</span>
        <span>INSTALLABLE OUTPUT</span>
      </div>
    </div>
  )
}

function FactoryRegister() {
  return (
    <div className="factory-register">
      <div className="factory-register-title">
        <span>factory recipe / every extension</span>
        <span>source: osbe monorepo</span>
      </div>
      <ol className="factory-register-route">
        {factoryStages.map((stage, index) => (
          <li
            key={stage.label}
            style={
              {
                "--accent": products[index]?.accent ?? "var(--ink)"
              } as React.CSSProperties
            }>
            <span>{stage.code}</span>
            <i aria-hidden="true" />
            <strong>{stage.label}</strong>
          </li>
        ))}
      </ol>
      <div className="factory-register-facts">
        {factoryFacts.map((fact, index) => (
          <div
            key={fact.label}
            style={
              {
                "--accent": products[index]?.accent ?? "var(--ink)"
              } as React.CSSProperties
            }>
            <strong>{String(fact.value).padStart(2, "0")}</strong>
            <span>{fact.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <main id="top">
      <section className="hero shell">
        <LineGutter />
        <div className="hero-copy reveal">
          <p className="hero-kicker">
            OPEN SOURCE PRODUCTION LINE // {storeItemLabel} STORE ITEMS
          </p>
          <h1>
            Browser
            <br />
            extension
            <br />
            factory.
          </h1>
          <p>
            OSBE turns focused ideas into production-ready Chrome extensions.
            One shared system handles the scaffold, permissions, artwork,
            checks, and release—out in the open.
          </p>
          <div className="hero-actions">
            <ArrowLink className="button-primary" href="#factory">
              Tour the factory
            </ArrowLink>
            <ArrowLink className="button-secondary" href="#extensions">
              Browse the output
            </ArrowLink>
          </div>
        </div>
        <div className="hero-tools reveal">
          <IconFan />
          <FactoryRegister />
          <p className="register-note">
            [ One foundation. Five focused outputs. Built in the open. ]
          </p>
        </div>
      </section>
      <div className="manifesto shell reveal">
        <strong>Not a collection. A production system.</strong>
        <p>
          Each extension is a finished tool and proof of the line behind it:
          shared foundations, explicit access, repeatable checks, and a clear
          path from idea to store.
        </p>
      </div>
    </main>
  )
}

function Factory() {
  return (
    <section className="factory-section section shell" id="factory">
      <div className="section-index reveal">
        <strong>02</strong>
        <span>/ FACTORY</span>
      </div>
      <div className="section-main">
        <h2 className="display-heading reveal">One line. Repeatable output.</h2>
        <div className="factory-intro reveal">
          <p>
            A software factory is not about shipping more for the sake of it. It
            is how OSBE makes the important parts—scope, access, quality, and
            release—repeatable.
          </p>
          <code>idea → scaffold → specify → verify → ship</code>
        </div>
        <ol className="factory-flow">
          {factoryStages.map((stage, index) => (
            <li
              className="factory-stage reveal"
              key={stage.label}
              style={
                {
                  "--accent": products[index]?.accent ?? "var(--ink)",
                  "--delay": `${index * 65}ms`
                } as React.CSSProperties
              }>
              <div className="factory-stage-head">
                <span>{stage.code}</span>
                <i aria-hidden="true" />
              </div>
              <h3>{stage.label}</h3>
              <p>{stage.detail}</p>
              <code>{stage.output}</code>
            </li>
          ))}
        </ol>
        <div className="factory-equation reveal">
          <span>INPUT</span>
          <strong>One focused browser problem</strong>
          <span aria-hidden="true">→</span>
          <span>OUTPUT</span>
          <strong>An extension people can inspect</strong>
        </div>
      </div>
    </section>
  )
}

function Extensions() {
  return (
    <section className="section shell extension-section" id="extensions">
      <div className="section-index reveal">
        <strong>03</strong>
        <span>/ OUTPUT</span>
      </div>
      <div className="section-main">
        <h2 className="display-heading reveal">
          Five extensions off the line.
        </h2>
        <div className="product-list">
          {products.map((product, index) => {
            const permissions = product.config.permissions
              .map((permission) => permission.name)
              .join(", ")
            const hostPermissions = product.config.hostPermissions
              .map((permission) => hostLabel(permission.name))
              .join(", ")

            return (
              <article
                className="product-row reveal"
                id={product.config.slug}
                key={product.config.slug}
                style={
                  {
                    "--accent": product.accent,
                    "--delay": `${index * 55}ms`
                  } as React.CSSProperties
                }>
                <div className="product-identity">
                  <img src={product.icon} alt="" />
                  <div>
                    <h3>{product.shortName}</h3>
                    <p>{product.description}</p>
                    <div className="product-links">
                      {product.config.store.storeId ? (
                        <ArrowLink
                          href={`https://chromewebstore.google.com/detail/${product.config.store.storeId}`}>
                          Add to Chrome
                        </ArrowLink>
                      ) : null}
                      <a
                        className="source-link"
                        href={`${repoUrl}/tree/main/extensions/${product.config.slug}`}>
                        View source
                      </a>
                    </div>
                  </div>
                </div>
                <dl className="product-facts">
                  <div>
                    <dt>trigger</dt>
                    <dd>{product.trigger}</dd>
                  </div>
                  <div>
                    <dt>permissions</dt>
                    <dd>{permissions || "none"}</dd>
                  </div>
                  <div>
                    <dt>site access</dt>
                    <dd>{hostPermissions || "none"}</dd>
                  </div>
                  <div>
                    <dt>local data</dt>
                    <dd>{product.data}</dd>
                  </div>
                </dl>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="principles section shell" id="principles">
      <div className="section-index reveal">
        <strong>04</strong>
        <span>/ STANDARDS</span>
      </div>
      <div className="section-main">
        <h2 className="display-heading reveal">
          Every release shows its working.
        </h2>
        <p className="section-intro reveal">
          The factory only works if its output is inspectable. Every OSBE
          extension publishes the facts that matter before you install it.
        </p>
        <div className="principle-grid">
          {principles.map((principle, index) => (
            <article
              className="principle reveal"
              key={principle.title}
              style={
                {
                  "--delay": `${index * 70}ms`,
                  "--accent": products[index]?.accent ?? "var(--ink)"
                } as React.CSSProperties
              }>
              <span className="principle-code">{principle.code}</span>
              <h3>{principle.title} —</h3>
              <p>{principle.detail}</p>
              <code>{principle.sample}</code>
            </article>
          ))}
        </div>
        <ArrowLink
          className="principle-link"
          href={`${repoUrl}/blob/main/docs/brand.md`}>
          Read the principles
        </ArrowLink>
      </div>
    </section>
  )
}

function BuildSection() {
  const command = "pnpm new:extension my-extension"
  const [copied, setCopied] = useState(false)

  async function copyCommand() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="build-section" id="build">
      <div className="shell build-shell">
        <div className="build-index" aria-hidden="true">
          <span>05</span>
          <span>// BUILD ON THE LINE</span>
        </div>
        <div className="build-copy reveal">
          <h2>Put an idea on the line.</h2>
          <p>
            Start with the same factory floor behind every OSBE extension, then
            inspect it, adapt it, and ship your own focused tool.
          </p>
        </div>
        <div className="build-workbench reveal">
          <div className="command">
            <code>
              <span aria-hidden="true">›</span> {command}
            </code>
            <button type="button" onClick={copyCommand}>
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="build-facts">
            <span>
              <i style={{ background: "var(--markdown)" }} />
              TypeScript + Plasmo
            </span>
            <span>
              <i style={{ background: "var(--blocker)" }} />
              Shared UI and release tooling
            </span>
            <span>
              <i style={{ background: "var(--capture)" }} />
              Manifest V3 ready
            </span>
          </div>
          <div className="build-links">
            <ArrowLink href={`${repoUrl}/blob/main/docs/create-extension.md`}>
              Read the build guide
            </ArrowLink>
            <ArrowLink href={repoUrl}>Browse the repository</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark compact />
            <p>The open-source browser extension factory.</p>
          </div>
          <div className="footer-column">
            <strong>Factory</strong>
            <a href="#factory">Production line</a>
            <a href="#extensions">Shipped output</a>
          </div>
          <div className="footer-column">
            <strong>Build</strong>
            <a href={`${repoUrl}/blob/main/docs/create-extension.md`}>
              Build guide
            </a>
            <a href={`${repoUrl}/issues`}>Suggest an extension</a>
          </div>
          <div className="footer-column">
            <strong>GitHub</strong>
            <a href={repoUrl}>Repository</a>
            <a href={`${repoUrl}/issues`}>Issues</a>
          </div>
          <div className="footer-column">
            <strong>Trust</strong>
            <a href={`${repoUrl}/blob/main/docs/brand.md`}>Principles</a>
            <a href="#principles">Permission model</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>OSBE // FACTORY FLOOR</span>
          <strong>The factory is the code.</strong>
          <span>FOCUSED TOOLS OUT</span>
        </div>
      </div>
    </footer>
  )
}

export function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal")
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("revealed"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <Hero />
      <Factory />
      <Extensions />
      <Principles />
      <BuildSection />
      <Footer />
    </>
  )
}

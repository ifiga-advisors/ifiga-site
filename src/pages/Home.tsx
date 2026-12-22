import { Leaf, Users, TrendingUp, ShieldCheck, Landmark, Briefcase, Handshake, ArrowRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"
import Container from "../components/ui/Container"
import Button from "../components/ui/Button"
import SectionHeading from "../components/ui/SectionHeading"
import { company } from "../data/site"
import { cta } from "../data/content/labels"
import { assest } from "../lib/asset"

type Pillar = { icon: LucideIcon; title: string; text: string }

const pillars: Pillar[] = [
  { icon: Leaf, title: "Sustainability", text: "Green finance and ESG at the core of every engagement." },
  { icon: Users, title: "Social Impact", text: "Measurable positive outcomes for people and communities." },
  { icon: TrendingUp, title: "Financial Growth", text: "Stronger performance and access to sustainable funding." },
  { icon: ShieldCheck, title: "Trust & Integrity", text: "The highest standards of ethics and accountability." },
]

/** Audience groups shown in the strip below the hero. */
const audiences: { icon: LucideIcon; label: string }[] = [
  { icon: Landmark, label: "Microfinance Institutions" },
  { icon: Users, label: "Cooperatives" },
  { icon: Briefcase, label: "SMEs" },
  { icon: Handshake, label: "Development Partners" },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Container className="hero__inner">
          <div className="hero__content">
            <span className="hero__eyebrow">{company.fullName}</span>
            <h1 className="hero__title">
              Driving <span className="hero__title-accent">Sustainable Finance.</span>
              <span className="hero__title-line2">Creating Lasting Impact.</span>
            </h1>
            <p className="hero__text">
              A Rwandan advisory firm helping MFIs, cooperatives, SMEs, and
              development partners strengthen governance, embed sustainability,
              and achieve lasting impact.
            </p>
            <div className="hero__actions">
              <Button to="/services" variant="accent" pill>
                Our Services <ArrowRight size={18} />
              </Button>
              <Link to="/about" className="hero__link group">
                Explore Our Approach
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="hero__media">
            <img
              src={assest("/people_in_office.png")}
              alt="IFIGA advisors in a strategy session in Kigali"
              className="hero__image"
            />
          </div>
        </Container>

        <div className="audience-strip">
          <Container className="audience-strip__inner">
            {audiences.map((a) => (
              <Link key={a.label} to="/services" className="audience-pill">
                <a.icon size={16} /> {a.label}
              </Link>
            ))}
          </Container>
        </div>
      </section>

      {/* Value pillars */}
      <section className="section">
        <Container>
          <SectionHeading eyebrow="Why IFIGA" title="What we stand for" center />
          <div className="feature-grid">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="card card--hover">
                <div className="feature-icon">
                  <pillar.icon size={24} />
                </div>
                <h3 className="card__title">{pillar.title}</h3>
                <p className="card__text">{pillar.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section section--alt">
        <Container>
          <div className="cta-band">
            <h2 className="section-heading">{cta.homeTitle}</h2>
            <p className="lead max-w-xl">{cta.homeText}</p>
            <Button to="/contact" variant="primary">{cta.button}</Button>
          </div>
        </Container>
      </section>
    </>
  )
}

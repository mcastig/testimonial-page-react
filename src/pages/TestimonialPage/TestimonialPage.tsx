import googleLogo from '../../assets/google-png.png'
import metaLogo from '../../assets/meta-png.png'
import checkIcon from '../../assets/Done_ring_round_fill.svg'
import starFill from '../../assets/Star_fill.svg'
import TestimonialCard, { type TestimonialData } from '../../components/TestimonialCard/TestimonialCard'
import './TestimonialPage.css'

// ─── Static data ─────────────────────────────────────────────────────────────

const checklistItems: string[] = [
  'Checklist to Review an Academic Paper',
  'Peer Review Checklist',
  'Checklist for Editors, Reviewers, and Authors of SPIE Journals',
]

const description: string = `Reviewers is where people can access guidelines,
  checklists, and other tools to assist them in reviewing papers or manuscripts.
  It provides a structured approach to ensure that the review process is thorough,
  efficient, and consistent.`

const testimonials: TestimonialData[] = [
  {
    logo: googleLogo,
    logoAlt: 'Google',
    reviewer: 'Samantha Lee',
    quote: 'The checklist ensures that the review process is thorough',
    stars: 4,
    cardClass: 'google-card',
  },
  {
    logo: metaLogo,
    logoAlt: 'Meta',
    reviewer: 'Rachel Patel',
    quote: 'I highly recommend the Writecream Business Description',
    stars: 5,
    cardClass: 'meta-card',
  },
]

// ─── Page component ───────────────────────────────────────────────────────────

function TestimonialPage() {
  return (
    <main className="page">
      <div className="layout">

        {/* Left — content */}
        <section className="content-col">
          <div className="star-badge" aria-hidden="true">
            <img src={starFill} alt="" className="badge-star" />
          </div>

          <h1 className="heading">Reviewers</h1>

          <p className="description">
            {description}
          </p>

          <ul className="checklist">
            {checklistItems.map((item) => (
              <li key={item} className="checklist-item">
                <img
                  src={checkIcon}
                  alt=""
                  className="check-icon"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Right — testimonial cards */}
        <div className="cards-col">
          {testimonials.map((t) => (
            <TestimonialCard key={t.reviewer} testimonial={t} />
          ))}
        </div>

      </div>
    </main>
  )
}

export default TestimonialPage

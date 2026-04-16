import StarRating from '../StarRating/StarRating'
import './TestimonialCard.css'

export interface TestimonialData {
  logo: string
  logoAlt: string
  reviewer: string
  quote: string
  stars: number
  cardClass: string
}

interface TestimonialCardProps {
  testimonial: TestimonialData
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className={`testimonial-card ${testimonial.cardClass}`}>
      <header className="card-header">
        <img
          src={testimonial.logo}
          alt={testimonial.logoAlt}
          className="brand-logo"
        />
        <StarRating count={testimonial.stars} />
      </header>
      <p className="reviewer-name">{testimonial.reviewer}</p>
      <p className="review-quote">{testimonial.quote}</p>
    </article>
  )
}

export default TestimonialCard

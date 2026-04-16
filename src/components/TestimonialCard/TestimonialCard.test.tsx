import { render, screen } from '@testing-library/react'
import TestimonialCard, { type TestimonialData } from './TestimonialCard'

const googleTestimonial: TestimonialData = {
  logo: '/google-png.png',
  logoAlt: 'Google',
  reviewer: 'Samantha Lee',
  quote: 'The checklist ensures that the review process is thorough',
  stars: 4,
  cardClass: 'google-card',
}

const metaTestimonial: TestimonialData = {
  logo: '/meta-png.png',
  logoAlt: 'Meta',
  reviewer: 'Rachel Patel',
  quote: 'I highly recommend the Writecream Business Description',
  stars: 5,
  cardClass: 'meta-card',
}

describe('TestimonialCard', () => {
  describe('content rendering', () => {
    it('renders the reviewer name', () => {
      render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(screen.getByText('Samantha Lee')).toBeInTheDocument()
    })

    it('renders the review quote', () => {
      render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(
        screen.getByText('The checklist ensures that the review process is thorough'),
      ).toBeInTheDocument()
    })

    it('renders the brand logo with the correct alt text', () => {
      render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(screen.getByRole('img', { name: 'Google' })).toBeInTheDocument()
    })

    it('renders the brand logo with the correct src', () => {
      render(<TestimonialCard testimonial={googleTestimonial} />)
      const logo = screen.getByRole('img', { name: 'Google' }) as HTMLImageElement
      expect(logo.src).toContain('google-png.png')
    })
  })

  describe('star rating', () => {
    it('renders a star rating with the correct count for Google (4 stars)', () => {
      render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(screen.getByRole('img', { name: '4 out of 5 stars' })).toBeInTheDocument()
    })

    it('renders a star rating with the correct count for Meta (5 stars)', () => {
      render(<TestimonialCard testimonial={metaTestimonial} />)
      expect(screen.getByRole('img', { name: '5 out of 5 stars' })).toBeInTheDocument()
    })
  })

  describe('card class', () => {
    it('applies the google-card class', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(container.querySelector('article')).toHaveClass('google-card')
    })

    it('applies the meta-card class', () => {
      const { container } = render(<TestimonialCard testimonial={metaTestimonial} />)
      expect(container.querySelector('article')).toHaveClass('meta-card')
    })

    it('always applies the base testimonial-card class', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(container.querySelector('article')).toHaveClass('testimonial-card')
    })
  })

  describe('structure', () => {
    it('renders as an article element', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(container.querySelector('article')).toBeInTheDocument()
    })

    it('renders a card-header wrapper', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      expect(container.querySelector('.card-header')).toBeInTheDocument()
    })

    it('renders reviewer name as a paragraph element', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      const name = container.querySelector('.reviewer-name')
      expect(name?.tagName.toLowerCase()).toBe('p')
      expect(name?.textContent).toBe('Samantha Lee')
    })

    it('renders quote as a paragraph element', () => {
      const { container } = render(<TestimonialCard testimonial={googleTestimonial} />)
      const quote = container.querySelector('.review-quote')
      expect(quote?.tagName.toLowerCase()).toBe('p')
    })
  })
})

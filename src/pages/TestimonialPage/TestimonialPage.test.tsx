import { render, screen } from '@testing-library/react'
import TestimonialPage from './TestimonialPage'

describe('TestimonialPage', () => {
  describe('heading and description', () => {
    it('renders the page heading', () => {
      render(<TestimonialPage />)
      expect(screen.getByRole('heading', { name: 'Reviewers', level: 1 })).toBeInTheDocument()
    })

    it('renders the description text', () => {
      render(<TestimonialPage />)
      expect(
        screen.getByText(/Reviewers is where people can access guidelines/i),
      ).toBeInTheDocument()
    })

    it('renders a <main> landmark element', () => {
      render(<TestimonialPage />)
      expect(screen.getByRole('main')).toBeInTheDocument()
    })
  })

  describe('checklist', () => {
    it('renders all three checklist items', () => {
      render(<TestimonialPage />)
      expect(
        screen.getByText('Checklist to Review an Academic Paper'),
      ).toBeInTheDocument()
      expect(screen.getByText('Peer Review Checklist')).toBeInTheDocument()
      expect(
        screen.getByText(
          'Checklist for Editors, Reviewers, and Authors of SPIE Journals',
        ),
      ).toBeInTheDocument()
    })

    it('renders the checklist as a <ul> element', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('ul.checklist')).toBeInTheDocument()
    })

    it('renders exactly three checklist items', () => {
      const { container } = render(<TestimonialPage />)
      const items = container.querySelectorAll('.checklist-item')
      expect(items).toHaveLength(3)
    })

    it('renders a check icon in each checklist item', () => {
      const { container } = render(<TestimonialPage />)
      const icons = container.querySelectorAll('.checklist-item .check-icon')
      expect(icons).toHaveLength(3)
    })

    it('marks every check icon as aria-hidden', () => {
      const { container } = render(<TestimonialPage />)
      const icons = container.querySelectorAll('.check-icon')
      icons.forEach((icon) => {
        expect(icon).toHaveAttribute('aria-hidden', 'true')
      })
    })
  })

  describe('star badge', () => {
    it('renders the star badge element', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('.star-badge')).toBeInTheDocument()
    })

    it('marks the star badge as aria-hidden', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('.star-badge')).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('testimonial cards', () => {
    it('renders the Samantha Lee testimonial', () => {
      render(<TestimonialPage />)
      expect(screen.getByText('Samantha Lee')).toBeInTheDocument()
    })

    it('renders the Rachel Patel testimonial', () => {
      render(<TestimonialPage />)
      expect(screen.getByText('Rachel Patel')).toBeInTheDocument()
    })

    it('renders both testimonial quotes', () => {
      render(<TestimonialPage />)
      expect(
        screen.getByText('The checklist ensures that the review process is thorough'),
      ).toBeInTheDocument()
      expect(
        screen.getByText('I highly recommend the Writecream Business Description'),
      ).toBeInTheDocument()
    })

    it('renders exactly two testimonial cards', () => {
      const { container } = render(<TestimonialPage />)
      const cards = container.querySelectorAll('.testimonial-card')
      expect(cards).toHaveLength(2)
    })

    it('renders the Google card before the Meta card', () => {
      const { container } = render(<TestimonialPage />)
      const cards = container.querySelectorAll('.testimonial-card')
      expect(cards[0]).toHaveClass('google-card')
      expect(cards[1]).toHaveClass('meta-card')
    })

    it('renders star ratings for both testimonials', () => {
      render(<TestimonialPage />)
      expect(screen.getByRole('img', { name: '4 out of 5 stars' })).toBeInTheDocument()
      expect(screen.getByRole('img', { name: '5 out of 5 stars' })).toBeInTheDocument()
    })
  })

  describe('layout structure', () => {
    it('renders the two-column layout wrapper', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('.layout')).toBeInTheDocument()
    })

    it('renders the content column', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('.content-col')).toBeInTheDocument()
    })

    it('renders the cards column', () => {
      const { container } = render(<TestimonialPage />)
      expect(container.querySelector('.cards-col')).toBeInTheDocument()
    })
  })
})

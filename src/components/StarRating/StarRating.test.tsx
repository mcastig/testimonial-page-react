import { render, screen } from '@testing-library/react'
import StarRating from './StarRating'

describe('StarRating', () => {
  describe('rendering', () => {
    it('renders 5 star images by default', () => {
      const { container } = render(<StarRating count={3} />)
      const stars = container.querySelectorAll('.star')
      expect(stars).toHaveLength(5)
    })

    it('renders the correct total when a custom max is provided', () => {
      const { container } = render(<StarRating count={2} max={3} />)
      const stars = container.querySelectorAll('.star')
      expect(stars).toHaveLength(3)
    })

    it('renders a wrapper element with role="img"', () => {
      render(<StarRating count={4} />)
      expect(screen.getByRole('img', { name: /4 out of 5 stars/i })).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('sets the correct aria-label for the given count and default max', () => {
      render(<StarRating count={4} />)
      const rating = screen.getByRole('img', { name: '4 out of 5 stars' })
      expect(rating).toBeInTheDocument()
    })

    it('sets the correct aria-label when a custom max is provided', () => {
      render(<StarRating count={2} max={4} />)
      const rating = screen.getByRole('img', { name: '2 out of 4 stars' })
      expect(rating).toBeInTheDocument()
    })

    it('marks every individual star image as aria-hidden', () => {
      const { container } = render(<StarRating count={3} />)
      const stars = container.querySelectorAll('.star')
      stars.forEach((star) => {
        expect(star).toHaveAttribute('aria-hidden', 'true')
      })
    })

    it('gives every individual star an empty alt attribute', () => {
      const { container } = render(<StarRating count={3} />)
      const stars = container.querySelectorAll('.star')
      stars.forEach((star) => {
        expect(star).toHaveAttribute('alt', '')
      })
    })
  })

  describe('filled vs empty stars', () => {
    it('renders the correct number of filled stars', () => {
      const { getAllByTestId } = render(<StarRating count={3} />)
      expect(getAllByTestId('star-filled')).toHaveLength(3)
    })

    it('renders the correct number of empty stars', () => {
      const { getAllByTestId } = render(<StarRating count={3} />)
      expect(getAllByTestId('star-empty')).toHaveLength(2)
    })

    it('renders all filled stars when count equals max', () => {
      const { getAllByTestId, queryAllByTestId } = render(<StarRating count={5} />)
      expect(getAllByTestId('star-filled')).toHaveLength(5)
      expect(queryAllByTestId('star-empty')).toHaveLength(0)
    })

    it('renders all empty stars when count is zero', () => {
      const { getAllByTestId, queryAllByTestId } = render(<StarRating count={0} />)
      expect(getAllByTestId('star-empty')).toHaveLength(5)
      expect(queryAllByTestId('star-filled')).toHaveLength(0)
    })
  })
})

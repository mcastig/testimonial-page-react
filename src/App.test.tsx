import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the testimonial page', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Reviewers', level: 1 })).toBeInTheDocument()
  })
})

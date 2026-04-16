import starFill from '../../assets/Star_fill.svg'
import starGray from '../../assets/Star_fill_gray.svg'
import './StarRating.css'

interface StarRatingProps {
  count: number
  max?: number
}

function StarRating({ count, max = 5 }: StarRatingProps) {
  return (
    <div className="star-rating" role="img" aria-label={`${count} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <img
          key={i}
          src={i < count ? starFill : starGray}
          alt=""
          className="star"
          aria-hidden="true"
          data-testid={i < count ? 'star-filled' : 'star-empty'}
        />
      ))}
    </div>
  )
}

export default StarRating

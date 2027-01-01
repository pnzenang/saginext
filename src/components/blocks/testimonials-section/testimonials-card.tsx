import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'

type Testimonial = {
  name: string
  handle: string

  rating: number
  content: string

  // platformName: string
  // platformIcon: string
}

// Lucide's star outline, used as a CSS mask so a whole row of stars is two plain divs instead of ten SVGs.
// The home page shows each card several times in the scrolling marquee, so this keeps the page much lighter.
const starMask =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'/%3E%3C/svg%3E\")"

const starMaskStyle = {
  maskImage: starMask,
  maskRepeat: 'repeat-x',
  maskSize: '22px 22px',
  WebkitMaskImage: starMask,
  WebkitMaskRepeat: 'repeat-x',
  WebkitMaskSize: '22px 22px'
} as const

const StarRating = ({ rating }: { rating: number }) => (
  <div role='img' aria-label={`${rating} out of 5 stars`} className='relative h-[22px] w-[110px]'>
    <div className='absolute inset-0 bg-amber-600/20 dark:bg-amber-400/20' style={starMaskStyle} />
    <div
      className='absolute inset-y-0 left-0 bg-amber-600 dark:bg-amber-400'
      style={{ ...starMaskStyle, width: `${(Math.min(Math.max(rating, 0), 5) / 5) * 100}%` }}
    />
  </div>
)

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <Card className='w-96 shrink-0 shadow-none hover:shadow-md'>
      <CardContent className='space-y-4'>
        <div className='flex items-center justify-between gap-3'>
          <StarRating rating={testimonial.rating} />

          <div className='flex items-center gap-1.5'></div>
        </div>

        <p>{testimonial.content}</p>

        <div className='flex items-center gap-3'>
          <Avatar className='size-10'>
            {/* <AvatarImage src={testimonial.avatar} alt={testimonial.name} /> */}
            <AvatarFallback className='text-sm'>
              {testimonial.name
                .split(' ', 2)
                .map(n => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div className='space-y-0.5'>
            <h3 className='font-medium'>{testimonial.name}</h3>
            <p className='text-muted-foreground'>{testimonial.handle}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TestimonialCard

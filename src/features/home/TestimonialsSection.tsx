import { SectionHeader } from '@/components/common/SectionHeader'
import { TESTIMONIALS } from '@/constants/testimonials'

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading">
      <SectionHeader
        id="testimonials-heading"
        title="Happy Parents"
        description="Real stories from families who love Little Styles."
      />      <div className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article key={item.id} className="testimonial-card">
            <img
              src={item.image}
              alt=""
              className="mb-3 h-14 w-14 rounded-full object-cover"
              loading="lazy"
            />
            <p className="testimonial-quote mb-3">{item.text}</p>
            <p className="testimonial-name">{item.name}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const testimonials = [
  {
    name: "Isabelle Hart",
    role: "Private client, New York",
    quote: "The handover experience was immaculate. Every detail felt curated around me.",
  },
  {
    name: "Marcus Levin",
    role: "Founder, Miami",
    quote: "Inventory quality is exceptional and the reservation process feels genuinely premium.",
  },
  {
    name: "Daniel Cho",
    role: "Collector, Los Angeles",
    quote: "Time 2 Drive understands how to present rare cars with restraint and confidence.",
  },
];

export default function TestimonialSlider() {
  return (
    <Swiper spaceBetween={24} slidesPerView={1.1} breakpoints={{ 900: { slidesPerView: 3 } }}>
      {testimonials.map((item) => (
        <SwiperSlide key={item.name}>
          <article className="testimonial-card">
            <p className="quote">“{item.quote}”</p>
            <strong>{item.name}</strong>
            <span>{item.role}</span>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

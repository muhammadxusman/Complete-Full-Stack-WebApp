import { motion } from "framer-motion";
import { ArrowRight, BadgeDollarSign, ShieldCheck, Sparkles, TimerReset } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import NewsletterSection from "../components/NewsletterSection";
import SectionHeading from "../components/SectionHeading";
import TestimonialSlider from "../components/TestimonialSlider";
import VehicleCard from "../components/VehicleCard";
import api from "../services/api";

const highlights = [
  { icon: Sparkles, title: "Curated specification", copy: "Every vehicle is hand-selected for provenance, finish, and desirability." },
  { icon: ShieldCheck, title: "Concierge assurance", copy: "Verification, certification, and white-glove delivery on every transaction." },
  { icon: BadgeDollarSign, title: "Tailored financing", copy: "Luxury purchase structures designed for flexibility and speed." },
  { icon: TimerReset, title: "Reservation priority", copy: "Secure private test drives and appointments directly from the platform." },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/vehicles/featured").then((response) => setFeatured(response.data)).catch(() => setFeatured([]));
  }, []);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-backdrop" />
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="eyebrow">The luxury dealership platform</p>
            <h1>Curated performance for clients who buy with instinct and expect precision.</h1>
            <p>
              Time 2 Drive blends cinematic discovery, concierge reservations, and a premium digital showroom for the world’s most desirable automobiles.
            </p>
            <div className="hero-actions">
              <Link to="/inventory" className="button">
                Explore inventory
                <ArrowRight size={18} />
              </Link>
              <Link to="/reserve" className="ghost-button">
                Reserve a consultation
              </Link>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <div className="hero-stat-card">
              <span>Available collection</span>
              <strong>32 elite vehicles</strong>
            </div>
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80"
              alt="Luxury car"
            />
          </motion.div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Featured collection"
          title="Statement vehicles presented with the restraint of a private showroom."
          copy="A rotating selection of executive sedans, performance SUVs, grand tourers, and halo models."
        />
        <div className="grid cards-grid">
          {featured.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Why clients return"
          title="Digital elegance backed by a robust dealership operation."
          copy="From sourcing to handover, every step is designed to feel efficient, polished, and personal."
          align="center"
        />
        <div className="grid highlight-grid">
          {highlights.map((item) => (
            <article className="glass-card" key={item.title}>
              <item.icon size={24} />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section split-section">
        <div className="split-panel dark-panel">
          <p className="eyebrow">Bespoke experience</p>
          <h2>Reserve discreet showroom appointments or private test drives in moments.</h2>
          <p>Choose your preferred vehicle, specify your ideal date and time, and manage every reservation from your personal dashboard.</p>
          <Link to="/reserve" className="button">Book your visit</Link>
        </div>
        <div className="split-panel image-panel">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80" alt="Interior showroom" />
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Client voices"
          title="A reputation built on discretion, quality, and speed."
          copy="What our collectors and executives say after working with Time 2 Drive."
        />
        <TestimonialSlider />
      </section>

      <section className="container section faq-grid">
        <SectionHeading
          eyebrow="Frequently asked"
          title="Answers for reservations, finance, sourcing, and delivery."
          copy="Designed for clients who want clarity before they make the call."
        />
        {[
          ["Can I reserve a vehicle online?", "Yes. Registered users can reserve or request a test drive directly from the vehicle page or reservation page."],
          ["Do you offer financing support?", "Yes. Submit a financing inquiry and our team will respond with tailored options and timelines."],
          ["Can I save vehicles?", "Authenticated users can add vehicles to favorites and review them later from the dashboard."],
          ["Is admin inventory management included?", "Yes. The admin dashboard supports vehicle creation, editing, deletion, reservation management, and inquiry review."],
        ].map(([question, answer]) => (
          <article key={question} className="faq-card">
            <h3>{question}</h3>
            <p>{answer}</p>
          </article>
        ))}
      </section>

      <NewsletterSection />
    </main>
  );
}

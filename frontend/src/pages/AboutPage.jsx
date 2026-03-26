import SectionHeading from "../components/SectionHeading";

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="container section">
        <SectionHeading
          eyebrow="About the marque"
          title="Time 2 Drive was built to translate a private showroom mindset into a premium digital platform."
          copy="Our approach favors rare specification, aesthetic restraint, operational clarity, and a customer experience shaped around discretion."
        />
        <div className="about-grid">
          <article className="glass-card">
            <h3>Selection</h3>
            <p>We source luxury sedans, super SUVs, and collectible grand tourers with careful attention to provenance and finish.</p>
          </article>
          <article className="glass-card">
            <h3>Delivery</h3>
            <p>From remote reservations to tailored handover, the journey is structured to feel calm, intelligent, and high touch.</p>
          </article>
          <article className="glass-card">
            <h3>Operations</h3>
            <p>The platform includes inventory control, client dashboards, inquiry management, reservations, and role-based admin access.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

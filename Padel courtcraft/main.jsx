import React from "react";
import { createRoot } from "react-dom/client";
import { CheckCircle, Phone, Mail, ShieldCheck, Wrench, Sparkles, Zap } from "lucide-react";
import "./styles.css";

function App() {
  const plans = [
    {
      name: "Bronze",
      price: "£99",
      subtitle: "per court / month",
      description: "Perfect for clubs that want reliable monthly upkeep and early issue spotting.",
      features: [
        "1 maintenance visit per month",
        "Court surface brushing",
        "Sand redistribution",
        "Net tension check",
        "Basic glass and fence inspection",
        "Monthly condition report",
      ],
      highlight: false,
    },
    {
      name: "Silver",
      price: "£149",
      subtitle: "per court / month",
      description: "Our most popular plan for busy clubs that need regular preventative care.",
      features: [
        "2 maintenance visits per month",
        "Everything included in Bronze",
        "Glass and frame checks",
        "Fence, gate and net inspections",
        "Minor adjustments included",
        "Priority booking for repairs",
      ],
      highlight: true,
    },
    {
      name: "Gold",
      price: "£229",
      subtitle: "per court / month",
      description: "For premium clubs that want courts kept in top playing condition all month.",
      features: [
        "Weekly maintenance visits",
        "Everything included in Silver",
        "Deep surface care",
        "Detailed safety inspections",
        "Priority callout support",
        "Quarterly performance review",
      ],
      highlight: false,
    },
  ];

  const maintenanceItems = [
    "Artificial turf brushing and grooming",
    "Sand levels and redistribution",
    "Net tension and post checks",
    "Glass, fence and gate inspections",
    "Surface safety checks",
    "Maintenance reports after every visit",
  ];

  return (
    <div className="site">
      <header className="header">
        <div className="container header-inner">
          <div className="logo-wrap">
            <div className="logo-icon">
              <Zap size={25} />
            </div>
            <div className="logo-text">
              <span className="brand-name">Padel CourtCraft</span>
              <span className="brand-tagline">Professional Court Maintenance</span>
            </div>
          </div>
          <a href="#contact" className="button button-neon hide-mobile">Request a Quote</a>
        </div>
      </header>

      <main>
        <section className="container hero">
          <div className="hero-copy">
            <div className="pill">
              <Sparkles size={16} /> Specialist padel court maintenance
            </div>
            <h1>Keep your padel courts playing like new.</h1>
            <p className="lead">
              We help padel clubs protect their courts, reduce expensive repairs and keep players happy with regular maintenance contracts designed around your club.
            </p>
            <p>
              Founded by Alfie and Josh, Padel CourtCraft provides specialist maintenance services to keep padel courts safe, professional and performing at their best all year round.
            </p>
            <div className="hero-actions">
              <a href="#plans" className="button button-dark">View Plans</a>
              <a href="#contact" className="button button-outline">Speak to Us</a>
            </div>
          </div>

          <div className="card hero-card">
            <h2>What we maintain</h2>
            <div className="check-list">
              {maintenanceItems.map((item) => (
                <div className="check-item" key={item}>
                  <CheckCircle size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="white-section">
          <div className="container feature-grid">
            <div className="feature">
              <ShieldCheck size={34} />
              <h3>Prevent costly repairs</h3>
              <p>Small issues are spotted early before they become expensive court problems.</p>
            </div>
            <div className="feature">
              <Wrench size={34} />
              <h3>Regular professional care</h3>
              <p>Choose a monthly plan that keeps your courts maintained throughout the year.</p>
            </div>
            <div className="feature">
              <CheckCircle size={34} />
              <h3>Better player experience</h3>
              <p>Clean, safe and consistent courts help your club make a stronger impression.</p>
            </div>
          </div>
        </section>

        <section className="container founders">
          <div className="founders-card">
            <div className="pill dark-pill">
              <Sparkles size={16} /> Meet the Founders
            </div>
            <h2>Built by Alfie and Josh.</h2>
            <p>
              Padel CourtCraft was founded by Alfie and Josh with a simple goal: to give padel clubs a reliable, specialist maintenance service that protects their courts, reduces long-term repair costs and improves the player experience.
            </p>
          </div>
        </section>

        <section id="plans" className="container plans-section">
          <div className="section-title">
            <h2>Maintenance Plans</h2>
            <p>Simple monthly pricing per court. Plans can be adapted depending on the number of courts and how busy your club is.</p>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => (
              <div className={`plan-card ${plan.highlight ? "highlight" : ""}`} key={plan.name}>
                {plan.highlight && <div className="popular">Most Popular</div>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price-row">
                  <span className="price">{plan.price}</span>
                  <span className="subtitle">{plan.subtitle}</span>
                </div>
                <div className="plan-features">
                  {plan.features.map((feature) => (
                    <div className="check-item" key={feature}>
                      <CheckCircle size={20} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="#contact" className={`button full ${plan.highlight ? "button-dark" : "button-outline"}`}>
                  Ask About {plan.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <div className="container cta-inner">
            <h2>Not sure which plan your club needs?</h2>
            <p>We can inspect your courts and recommend the right level of maintenance based on usage, court age and current condition.</p>
            <a href="#contact" className="button button-neon">Book a Free Court Check</a>
          </div>
        </section>

        <section id="contact" className="container contact-section">
          <div className="contact-card">
            <h2>Get a maintenance quote</h2>
            <p>Tell us how many courts you have and Alfie or Josh will recommend the best plan for your club.</p>
            <div className="contact-options">
              <a href="tel:YOURNUMBER" className="contact-box">
                <Phone size={20} /> Call: Your Number
              </a>
              <a href="mailto:youremail@example.com" className="contact-box">
                <Mail size={20} /> Email: youremail@example.com
              </a>
            </div>
            <a href="mailto:youremail@example.com?subject=Padel%20CourtCraft%20Maintenance%20Quote" className="button button-dark">
              Request a Free Quote
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Padel CourtCraft. All rights reserved.</p>
          <p>Founded and operated by Alfie & Josh. Specialist padel court maintenance contracts for UK clubs.</p>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

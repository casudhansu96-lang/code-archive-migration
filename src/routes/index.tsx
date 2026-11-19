import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import logoAsset from "@/assets/sambhranta-logo-transparent.png.asset.json";
import markAsset from "@/assets/sambhranta-mark.png.asset.json";

const CONTACT = {
  phone: "+91 63709 63093",
  phoneLink: "+916370963093",
  email: "sambhrantadreamspace@gmail.com",
  whatsapp: "916370963093",
  location: "Chennai and Bangalore",
};

const HERO = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85";
const TITLE = "Sambhranta Dream Space | Build Your Dream";
const DESC = "Sambhranta Dream Space — construction, renovation and interior design services in Chennai and Bangalore. The Magical Art To Create Your Dream House.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: HERO },
      { name: "twitter:image", content: HERO },
    ],
  }),
  component: Index,
});

const portfolio = [
  ["photo-1600210492486-724fe5c67fb0", 900, "Contemporary living room design", "Living Spaces", "Comfort meets character"],
  ["photo-1600607687920-4e2a09cf159d", 700, "Modern residential architecture", "Modern Homes", "Built around your life"],
  ["photo-1600607687939-ce8a6c25118c", 700, "Elegant home interior with natural materials", "Interior Details", "The finishing touches"],
  ["photo-1600566753086-00f18fb6b3ea", 700, "Bright modern home interior", "Fresh Beginnings", "Make room for more"],
  ["photo-1600566753190-17f0baa2a6c3", 700, "Refined contemporary interior", "Thoughtful Renovation", "A new view on home"],
] as const;

type Enquiry = { name?: string; phone?: string; service?: string; budget?: string; location?: string; details?: string };
export function buildWhatsAppMessage(d: Enquiry) {
  return `Hello Sambhranta Dream Space, I would like to request a project quote.\n\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nBudget: ${d.budget}\nProject location: ${d.location || "Not provided"}\nProject details: ${d.details || "Not provided"}`;
}

function Index() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form)) as Enquiry;
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(d))}`, "_blank", "noopener");
  };

  return (
    <>
      <div className="topbar"><div className="wrap"><span>Construction · Renovation · Interior Design</span><span>Let’s bring your dream space to life</span></div></div>
      <header className="wrap nav">
        <a className="brand" href="#home" aria-label="Sambhranta Dream Space home"><img className="brandlogo" src={markAsset.url} alt="" width={46} height={46} /><span className="brandname">SAMBHRANTA<br />DREAM SPACE<small>DESIGN · BUILD · LIVE</small></span></a>
        <nav className="navlinks" aria-label="Main navigation"><a href="#services">Services</a><a href="#about">About</a><a href="#projects">Inspiration</a><a href="#contact">Contact</a><a className="btn btn-primary" href="#quote">Get a Quote ↗</a></nav>
      </header>
      <main>
        <section className="wrap hero" id="home">
          <div>
            <div className="eyebrow">Your vision, beautifully built</div>
            <h1>The Magical Art To Create <em>Your Dream House.</em></h1>
            <p className="hero-copy">From the first foundation to the final finishing touch, we help turn your ideas into spaces that feel truly yours. Explore construction, renovation and interior solutions with Sambhranta Dream Space.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#quote">Discuss Your Project ↗</a><a className="btn btn-outline" href="#services">Explore Services ↓</a></div>
            <div className="hero-note"><span className="note-line"></span> Thoughtful design. Quality craftsmanship. Spaces made for living.</div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo" role="img" aria-label="Modern elegant home interior"></div>
            <div className="round-stamp">DREAM<br />· DESIGN ·<br />DELIVER</div>
            <div className="photo-tag"><strong>Made for your life.</strong><span>Spaces shaped around your dreams.</span></div>
          </div>
        </section>

        <section className="services" id="services"><div className="wrap">
          <div className="section-head"><div><div className="eyebrow">What we do</div><h2>Everything your space needs.</h2></div><p>One team to help you plan, build and transform your space with care, creativity and attention to detail.</p></div>
          <div className="service-grid">
            {[["⌂", "Construction", "Build your home or property with considered planning, practical execution and a focus on lasting quality.", "Plan a build ↗"],
              ["↻", "Renovation", "Refresh, rework and reimagine existing spaces to better suit your needs, style and everyday life.", "Refresh your space ↗"],
              ["✳", "Interior Design", "Bring rooms to life with thoughtful layouts, colours, finishes, lighting and details that feel like you.", "Design your interior ↗"]].map(([i, t, p, l]) => (
              <article className="service-card" key={t}><div className="service-icon">{i}</div><h3>{t}</h3><p>{p}</p><a href="#quote">{l}</a></article>
            ))}
          </div>
        </div></section>

        <section id="about"><div className="wrap about-grid">
          <div className="about-art" role="img" aria-label="Warm contemporary living room interior"></div>
          <div className="about-copy">
            <div className="eyebrow">Welcome to our space</div>
            <h2>Good spaces start with understanding you.</h2>
            <p>At <strong>Sambhranta Dream Space</strong>, we believe a home is more than walls and rooms. It is where your everyday moments happen, where comfort meets character, and where your dreams take shape.</p>
            <p>Whether you are starting from the ground up or giving a much-loved space a new chapter, we aim to make the journey clear, collaborative and personal.</p>
            <div className="checks"><span>Design-led thinking</span><span>Practical planning</span><span>Detail-focused work</span><span>Client-first approach</span></div>
            <a className="btn btn-primary" href="#quote">Let’s Talk About Your Project ↗</a>
          </div>
        </div></section>

        <section className="process"><div className="wrap">
          <div className="section-head"><div><div className="eyebrow">Simple, collaborative process</div><h2>From idea to reality.</h2></div><p>A clear starting point makes the whole project easier. Here’s how we can work together.</p></div>
          <div className="process-grid">
            {[["01 / DISCOVER", "Tell us your vision", "Share your ideas, needs, location and what you want to achieve."],
              ["02 / PLAN", "Explore possibilities", "Discuss scope, design direction, priorities and an initial estimate."],
              ["03 / CREATE", "Bring it to life", "Align on the plan and coordinate the work with clear communication."],
              ["04 / COMPLETE", "Enjoy your space", "Review the finished work and step into your newly imagined space."]].map(([n, t, p]) => (
              <div className="step" key={n}><span className="step-num">{n}</span><h3>{t}</h3><p>{p}</p></div>
            ))}
          </div>
        </div></section>

        <section className="portfolio" id="projects"><div className="wrap">
          <div className="section-head"><div><div className="eyebrow">A little inspiration</div><h2>Imagine what’s possible.</h2></div><p>Use these design references to start the conversation. Replace them with your own completed projects and real project photos as your portfolio grows.</p></div>
          <div className="portfolio-grid">
            {portfolio.map(([id, w, alt, t, s]) => (
              <div className="portfolio-item" key={t}><img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`} alt={alt} loading="lazy" /><div className="portfolio-label"><strong>{t}</strong><span>{s}</span></div></div>
            ))}
          </div>
        </div></section>

        <section className="quote" id="quote"><div className="wrap quote-grid">
          <div id="contact">
            <div className="eyebrow" style={{ color: "var(--lime)" }}>Let’s make it happen</div>
            <h2>Tell us what you’re dreaming of.</h2>
            <p className="intro">Share a few details about your project. We’ll help you take the next step toward a space you’ll love.</p>
            <div className="contact-list">
              <div className="contact-item"><span className="contact-icon">☎</span><span><strong>Call us</strong><br /><a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a></span></div>
              <div className="contact-item"><span className="contact-icon">✉</span><span><strong>Email us</strong><br /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span></div>
              <div className="contact-item"><span className="contact-icon">⌖</span><span><strong>Service area</strong><br /><span>{CONTACT.location}</span></span></div>
            </div>
          </div>
          <form className="quote-form" onSubmit={onSubmit}>
            <h3>Request a project quote</h3>
            <p className="form-sub">Fill in the details and send your enquiry directly to us on WhatsApp.</p>
            <div className="form-grid">
              <div className="field"><label htmlFor="name">Your name *</label><input id="name" name="name" placeholder="Full name" required /></div>
              <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" name="phone" type="tel" placeholder="Your contact number" required /></div>
              <div className="field"><label htmlFor="service">Service needed *</label><select id="service" name="service" required defaultValue=""><option value="">Choose a service</option><option>New Construction</option><option>Renovation</option><option>Interior Design</option><option>Complete Home Solution</option><option>Other</option></select></div>
              <div className="field"><label htmlFor="budget">Approx. budget</label><select id="budget" name="budget" defaultValue="Not specified"><option value="Not specified">Select a range</option><option>Under ₹5 lakh</option><option>₹5–10 lakh</option><option>₹10–25 lakh</option><option>₹25–50 lakh</option><option>₹50 lakh+</option><option>Not sure yet</option></select></div>
              <div className="field full"><label htmlFor="location">Project location</label><input id="location" name="location" placeholder="City / locality" /></div>
              <div className="field full"><label htmlFor="details">Tell us about your project</label><textarea id="details" name="details" placeholder="Property type, approximate size, your ideas and timeline..." /></div>
            </div>
            <button className="btn btn-primary" type="submit">Send Enquiry on WhatsApp ↗</button>
            <p className="form-hint">This opens WhatsApp with your enquiry ready to send. No payment is collected here.</p>
          </form>
        </div></section>

        <section className="final-cta"><div className="wrap"><h2>Your dream home starts with one conversation.</h2><a className="btn btn-primary" href="#quote">Get Your Quote ↗</a></div></section>
      </main>
      <footer className="footer"><div className="wrap footer-row">
        <div className="brand"><img className="footer-logo" src={logoAsset.url} alt="Sambhranta Dream Space — the magical art to create your dream house" width={92} height={92} /><span className="brandname">SAMBHRANTA DREAM SPACE<small style={{ color: "#9fac9f" }}>THE MAGICAL ART TO CREATE YOUR DREAM HOUSE</small></span></div>
        <div><div className="footer-links"><a href="#services">Services</a><a href="#about">About</a><a href="#projects">Inspiration</a><a href="#quote">Request a Quote</a></div><p>© {new Date().getFullYear()} Sambhranta Dream Space. All rights reserved.</p></div>
      </div></footer>
      <a className="wa-float" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener">☏ WhatsApp Us</a>
    </>
  );
}

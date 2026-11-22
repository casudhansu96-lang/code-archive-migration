import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Areas, FAQs, ReferenceGallery } from "@/components/local-page";
import { pageHead, homeFAQs } from "@/content/local-seo";
const CONTACT = { phone: "+91 63709 63093", phoneLink: "+916370963093", email: "sambhrantadreamspace@gmail.com", whatsapp: "916370963093", location: "Chennai and Bangalore" };
export const Route = createFileRoute("/")({
  head: () => ({ ...pageHead({ path: "/", title: "Builders & Interiors Chennai & Bangalore | Sambhranta", description: "Sambhranta Dream Space offers construction, renovation and interior design in Chennai and Bangalore. Discuss your home and request a WhatsApp quote.", heading: "Sambhranta Dream Space", faqs: homeFAQs }), links: [...pageHead({ path: "/", title: "", description: "", heading: "" }).links, { rel: "preload", as: "image", href: "/natural-material-interior-chennai.webp", fetchPriority: "high" }] }),
  component: Index,
});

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

  return <main>
    <HomeHero/>
    <section id="about" className="who-section"><div className="wrap about-grid">
      <div className="accent-photo"><img src="/modern-living-room-interior-chennai.webp" alt="Warm contemporary living room with thoughtful seating — design reference" width={1200} height={900} loading="lazy"/><div className="image-signature">Thoughtful spaces.<br/>Lasting quality.</div></div>
      <div className="about-copy"><div className="eyebrow">Who we are</div><h2>Sambhranta Dream Space</h2><p className="section-kicker">Good spaces start with understanding you.</p>
        <p>At <strong>Sambhranta Dream Space</strong>, we believe a home is more than walls and rooms. It is where your everyday moments happen, where comfort meets character, and where your dreams take shape.</p>
        <p>Whether you are starting from the ground up or giving a much-loved space a new chapter, we aim to make the journey clear, collaborative and personal.</p>
        <div className="checks"><span>Design-led thinking</span><span>Practical planning</span><span>Detail-focused work</span><span>Client-first approach</span></div>
        <Button asChild className="btn btn-primary"><Link to="/about">Read More <ArrowRight size={17}/></Link></Button>
      </div></div></section>
    <section className="services" id="services"><div className="wrap"><div className="section-head centered"><div className="eyebrow">What we do</div><h2>Everything your space needs.</h2><p>One team to help you plan, build and transform your space with care, creativity and attention to detail.</p></div>
      <div className="service-grid">
      {([
        {path:'/services/construction-chennai',title:'Construction',city:'Chennai',image:'/modern-home-construction-bangalore.webp',copy:'Build your home or property with considered planning, practical execution and a focus on lasting quality.'},
        {path:'/services/renovation-chennai',title:'Renovation',city:'Chennai',image:'/bright-home-renovation-chennai.webp',copy:'Refresh, rework and reimagine existing spaces to better suit your needs, style and everyday life.'},
        {path:'/services/interior-design-chennai',title:'Interior Design',city:'Chennai',image:'/natural-material-interior-chennai.webp',copy:'Bring rooms to life with thoughtful layouts, colours, finishes, lighting and details that feel like you.'},
        {path:'/services/construction-bangalore',title:'Construction',city:'Bangalore',image:'/modern-home-construction-bangalore.webp',copy:'Construction in Bangalore, built around your life.'},
        {path:'/services/interior-design-bangalore',title:'Interior Design',city:'Bangalore',image:'/contemporary-interior-bangalore.webp',copy:'Interiors in Bangalore, shaped around your needs.'},
      ] as const).map(item=><article className="service-card" key={item.path}><Link to={item.path} className="service-card-image"><img src={item.image} alt={`${item.title} — design reference`} width={1200} height={800} loading="lazy"/><div className="service-card-title"><small>{item.city}</small><h3>{item.title}</h3><ArrowRight size={23}/></div></Link><div className="service-card-copy"><p>{item.copy}</p><Button asChild className="btn btn-primary"><Link to={item.path}>View More <ArrowRight size={15}/></Link></Button></div></article>)}
      </div></div></section>
    <section className="focus-band photo-band"><img className="band-photo" src="/modern-home-construction-bangalore.webp" alt="" width={1200} height={800} loading="lazy"/><div className="wrap focus-grid"><div><div className="eyebrow">Dream · Design · Deliver</div><h2>From idea to reality.</h2><p>A clear starting point makes the whole project easier. Here’s how we can work together.</p><Button asChild className="btn btn-primary"><Link to="/" hash="quote">Plan Your Space <ArrowRight size={17}/></Link></Button></div><div className="honest-tiles"><div><strong>3</strong><span>Core Services</span></div><div><strong>2</strong><span>Cities Served</span></div><div><strong>4</strong><span>Step Process</span></div><div><Phone size={30}/><span>WhatsApp Quote</span><small>Start a conversation in minutes</small></div></div></div></section>
    <section className="approach"><div className="wrap approach-grid"><div><div className="eyebrow">Our approach</div><h2>Build a better space with steady focus on quality</h2><Accordion type="single" collapsible defaultValue="discover" className="process-accordion">
      {[
        ['discover','01','Discover · Tell us your vision','Share your ideas, needs, location and what you want to achieve.'],
        ['plan','02','Plan · Explore possibilities','Discuss scope, design direction, priorities and an initial estimate.'],
        ['create','03','Create · Bring it to life','Align on the plan and coordinate the work with clear communication.'],
        ['complete','04','Complete · Enjoy your space','Review the finished work and step into your newly imagined space.'],
      ].map(([id,num,title,copy])=><AccordionItem key={id} value={id ?? ''}><AccordionTrigger><span><small>{num}</small>{title}</span></AccordionTrigger><AccordionContent forceMount>{copy}</AccordionContent></AccordionItem>)}
      </Accordion></div><div className="accent-photo approach-photo"><img src="/contemporary-interior-bangalore.webp" alt="Considered contemporary home interior — design reference" width={1200} height={800} loading="lazy"/></div></div></section>
    <section className="portfolio" id="projects"><div className="wrap"><div className="section-head centered"><div className="eyebrow">Inspiration</div><h2>Imagine what’s possible.</h2><p>Design references for your next space, not photographs of completed Sambhranta projects. Explore layouts, materials and ideas to discuss together.</p></div><ReferenceGallery/><div className="section-action"><Button asChild className="btn btn-primary"><Link to="/projects">View More <ArrowRight size={17}/></Link></Button></div></div></section>
    <section className="quote" id="quote"><div className="wrap"><div className="section-head centered"><div className="eyebrow">Let’s talk</div><h2>Tell us what you’re dreaming of.</h2><p>Share a few details about your project. We’ll help you take the next step toward a space you’ll love.</p></div><div className="quote-grid">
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
            <Button className="btn btn-primary" type="submit">Send Enquiry on WhatsApp →</Button>
            <p className="form-hint">This opens WhatsApp with your enquiry ready to send. No payment is collected here.</p>
          </form>
      <div className="contact-list" id="contact"><div className="contact-item"><Phone className="contact-icon"/><div><h3>Call us</h3><a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a></div></div><div className="contact-item"><Mail className="contact-icon"/><div><h3>Email us</h3><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></div><div className="contact-item"><MapPin className="contact-icon"/><div><h3>Service area</h3><span>{CONTACT.location}</span></div></div><Button asChild className="btn btn-outline"><Link to="/contact">Contact details and directions <ArrowRight size={17}/></Link></Button></div>
    </div></div></section>
    <Areas/><FAQs items={homeFAQs}/>
    <section className="final-cta photo-band"><img className="band-photo" src="/natural-material-interior-chennai.webp" alt="" width={1200} height={816} loading="lazy"/><div className="wrap"><div><div className="eyebrow">Work with us</div><h2>Your dream home starts with one conversation.</h2></div><Button asChild className="btn btn-primary"><Link to="/" hash="quote">Get Started <ArrowRight size={17}/></Link></Button></div></section>
  </main>;
}

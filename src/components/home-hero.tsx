import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';

const slides = [
  { image: '/natural-material-interior-chennai.webp', alt: 'Modern elegant home interior with natural materials — design reference', caption: 'Construction in Chennai & Bangalore', line: 'The Magical Art To Create Your Dream House.' },
  { image: '/bright-home-renovation-chennai.webp', alt: 'Bright refreshed home interior — renovation design reference', caption: 'Renovation that renews', line: 'Refresh, rework and reimagine your space.' },
  { image: '/contemporary-interior-bangalore.webp', alt: 'Contemporary home interior — Bangalore design reference', caption: 'Interiors made for your life', line: 'Comfort meets character. Spaces made for living.' },
];

export function HomeHero() {
  const [api, setApi] = useState<CarouselApi>(), [active, setActive] = useState(0), [paused, setPaused] = useState(false), [reduced, setReduced] = useState(false), [interacting, setInteracting] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches); update();
    media.addEventListener('change', update); return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!api) return;
    const select = () => setActive(api.selectedScrollSnap()); select(); api.on('select', select);
    return () => { api.off('select', select); };
  }, [api]);
  useEffect(() => {
    if (!api || paused || reduced || interacting) return;
    const timer = window.setInterval(() => { if (!document.hidden) api.scrollNext(); }, 6500);
    return () => window.clearInterval(timer);
  }, [api, paused, reduced, interacting]);
  return <section className="construction-hero" id="home" aria-label="Sambhranta Dream Space">
    <Carousel opts={{ loop: true }} setApi={setApi} className="hero-carousel" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}>
      <CarouselContent className="hero-track">{slides.map((slide, index) => <CarouselItem key={slide.image} className="hero-slide" aria-label={`${index + 1} of ${slides.length}`} aria-hidden={active !== index}>
        <img className="hero-image" src={slide.image} alt={slide.alt} width={1200} height={816} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'}/>
        <div className="hero-shade"/>
        <div className="wrap hero-caption"><div className="eyebrow">{slide.caption}</div>{index === 0 ? <h1>{slide.line}</h1> : <h2>{slide.caption}</h2>}{index > 0 && <p className="slide-line">{slide.line}</p>}
          <p className="hero-copy">From the first foundation to the final finishing touch, we help turn your ideas into spaces that feel truly yours. Explore construction, renovation and interior solutions with Sambhranta Dream Space.</p>
          <Button asChild className="btn btn-primary"><Link to="/" hash="quote" tabIndex={active === index ? 0 : -1}>Discuss Your Project <ArrowRight size={17}/></Link></Button>
          <p className="hero-note">Thoughtful design. Quality craftsmanship. Spaces made for living.</p>
        </div>
      </CarouselItem>)}</CarouselContent>
      <CarouselPrevious className="hero-arrow hero-prev"/><CarouselNext className="hero-arrow hero-next"/>
      <div className="hero-bottom wrap"><span>DESIGN · BUILD · LIVE</span><div className="hero-slide-controls"><span className="hero-pagination">0{active + 1} <span>/ 03</span></span><Button size="icon" variant="ghost" className="hero-pause" title={paused ? 'Play slideshow' : 'Pause slideshow'} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>{paused ? <Play size={15}/> : <Pause size={15}/>}</Button></div></div>
    </Carousel>
  </section>;
}
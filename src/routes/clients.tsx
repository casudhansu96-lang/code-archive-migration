import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/content/local-seo';

const clients = [
  { name: 'GERI Health Care', type: 'Healthcare', initials: 'GH' },
  { name: 'Mayan Designs', type: 'Design studio', initials: 'MD' },
  { name: 'Complus Systems Private Limited', type: 'Technology company', initials: 'CS' },
  { name: 'Renaissance Apartment', type: 'Residential · Bengaluru', initials: 'RA' },
  { name: 'MIMS Villas', type: 'Villas · Jakkur, Bangalore', initials: 'MV' },
];

export const Route = createFileRoute('/clients')({
  head: () => pageHead({ path: '/clients', title: 'Our Happy Clients | Sambhranta Dream Space', description: 'Clients who trusted Sambhranta Dream Space with construction, renovation and interiors, including GERI Health Care, Mayan Designs and MIMS Villas.', heading: 'Our happy clients' }),
  component: Clients,
});

function Clients() {
  return <main><section className="page-intro"><div className="wrap editorial"><div className="eyebrow">Trusted by</div><h1>Our happy clients.</h1><p className="page-lead">Homes, offices and communities we are proud to have worked with.</p></div></section>
    <section className="clients-band"><div className="wrap"><div className="client-grid">{clients.map(c => <article className="client-card" key={c.name}><div className="client-logo" aria-hidden="true">{c.initials}</div><h2>{c.name}</h2><p>{c.type}</p></article>)}</div>
    <div className="section-action"><Button asChild className="btn btn-primary"><Link to="/" hash="quote">Become our next happy client ↗</Link></Button></div></div></section></main>;
}

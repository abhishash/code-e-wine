import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Cpu } from 'lucide-react';
import { services } from '@/components/site/service-data';

type PageProps = { params: Promise<{ service: string }> };
const findService = (slug: string) => services.find(item => item.slug === slug);

export function generateStaticParams() {
  return services.map(service => ({ service: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = findService(slug);
  if (!service) return { title: 'Engineering Services' };
  return { title: service.title, description: service.summary, openGraph: { title: `${service.title} | CodeRobo`, description: service.summary } };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { service: slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  const Icon = service.icon;
  const related = services.filter(item => item.slug !== service.slug).slice(0, 3);
  return <main id="main-content" className="cr-page cr-service-detail">
    <section className={`cr-detail-hero${service.slug === 'humanoid-robotics' ? ' cr-detail-hero-image' : ''}`}>
      {service.slug === 'humanoid-robotics' ? <><video className="cr-detail-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/photos/40049041/pexels-photo-40049041.jpeg?auto=compress&cs=tinysrgb&w=2000" aria-hidden="true" tabIndex={-1}><source src="/robotics-motion.mp4" type="video/mp4" /></video><span className="cr-detail-image-shade" /></> : <div className="cr-detail-tech-visual"><span className="cr-detail-orbit" /><Icon aria-hidden="true" /><span className="cr-detail-tech-label">CODEROBO / ENGINEERING</span><span className="cr-detail-tech-code">SYSTEM 0{services.indexOf(service) + 1}</span></div>}
      <div className="cr-container cr-detail-hero-inner"><Link className="cr-back-link" href="/services"><ArrowLeft aria-hidden="true" /> All services</Link><span className="cr-eyebrow cr-eyebrow-light"><span /> ENGINEERING CAPABILITY / 0{services.indexOf(service) + 1}</span><h1>{service.title}<br /><em>designed for application.</em></h1><p>{service.summary}</p><Link className="cr-button cr-button-accent" href="/contact">Discuss this capability <ArrowUpRight aria-hidden="true" /></Link></div>
    </section>
    <section className="cr-section"><div className="cr-container cr-detail-intro"><div><span className="cr-kicker">OVERVIEW / {service.shortTitle.toUpperCase()}</span><h2>Connect the pieces.<br /><em>Make it work.</em></h2></div><div><p>{service.description}</p><p>We shape the approach around your application, team, and technical constraints—then work across the interfaces that make the full system dependable.</p></div></div></section>
    <section className="cr-detail-capabilities"><div className="cr-container cr-detail-columns"><div><span className="cr-kicker cr-kicker-light">WHAT WE CAN ENGINEER</span><h2>Capabilities</h2><div className="cr-detail-list">{service.capabilities.map((capability, i) => <div key={capability}><span>0{i + 1}</span><strong>{capability}</strong><Check aria-hidden="true" /></div>)}</div></div><div className="cr-detail-side"><div className="cr-detail-side-icon"><Cpu aria-hidden="true" /></div><span className="cr-kicker cr-kicker-light">APPLICATION CONTEXT</span><h3>Built around<br />your environment.</h3><p>Technical choices depend on the system, users, and operating conditions. We help define a practical path from requirements to integration.</p><div className="cr-detail-tags">{service.applications.map(app => <span key={app}>{app}</span>)}</div></div></div></section>
    <section className="cr-section"><div className="cr-container cr-detail-tech"><div><span className="cr-kicker">POSSIBLE TECHNOLOGY AREAS</span><h2>The right tools<br /><em>for the problem.</em></h2></div><div className="cr-chip-list">{service.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></div></section>
    <section className="cr-detail-related"><div className="cr-container"><div className="cr-section-head"><div><span className="cr-kicker cr-kicker-light">CONNECTED CAPABILITIES</span><h2>Explore more<br /><em>engineering disciplines.</em></h2></div><Link className="cr-text-link cr-text-link-light" href="/services">All services <ArrowRight aria-hidden="true" /></Link></div><div className="cr-related-grid">{related.map(({ icon: RelatedIcon, ...item }) => <Link href={`/services/${item.slug}`} className="cr-related-card" key={item.slug}><RelatedIcon aria-hidden="true" /><h3>{item.title}</h3><p>{item.summary}</p><ArrowUpRight aria-hidden="true" /></Link>)}</div></div></section>
    <section className="cr-detail-cta"><div className="cr-container cr-detail-cta-inner"><span className="cr-kicker">NEXT STEP</span><h2>Let&apos;s put this capability<br /><em>to work for you.</em></h2><p>Tell us about the system you&apos;re building and the challenge you&apos;re solving.</p><Link className="cr-button cr-button-dark" href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link></div></section>
  </main>;
}

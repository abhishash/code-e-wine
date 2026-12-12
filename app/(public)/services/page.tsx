import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Bot, Cable, Check, Code2 } from 'lucide-react';
import { services } from '@/components/site/service-data';

export const metadata: Metadata = {
  title: 'Software and Robotics Development',
  description: 'Explore CodeRobo’s two core divisions: advanced software development and humanoid robotics development, supported by embedded, AI, and integration capabilities.',
};

export default function ServicesPage() {
  return <main id="main-content" className="cr-page cr-services-page">
    <section className="cr-page-hero cr-container"><div className="cr-eyebrow"><span /> CODE ROBO / SOFTWARE + ROBOTICS</div><h1>Two divisions. <em>One engineering mindset.</em></h1><p>Advanced software development and humanoid robotics development, connected by a shared foundation in intelligent systems and integration.</p><Link className="cr-button cr-button-dark" href="/contact">Discuss your project <ArrowUpRight aria-hidden="true" /></Link><div className="cr-page-hero-code"><Cable aria-hidden="true" /><span>SOFTWARE<br />MEETS ROBOTICS</span><i>CR / 006</i></div></section>
    <section className="cr-services-divisions"><div className="cr-container cr-services-division-grid"><Link href="/services/software-development"><Code2 aria-hidden="true" /><span>CODE ROBO SOFTWARE</span><h2>Advanced Software<br /><em>Development</em></h2><p>Custom software, applications, enterprise systems, AI products, and cloud platforms.</p><b>Explore software solutions <ArrowUpRight aria-hidden="true" /></b></Link><Link href="/services/humanoid-robotics"><Bot aria-hidden="true" /><span>CODE ROBO ROBOTICS</span><h2>Humanoid Robotics<br /><em>Development</em></h2><p>Robotics software, embedded intelligence, motion systems, perception, and integration.</p><b>Explore robotics development <ArrowUpRight aria-hidden="true" /></b></Link></div></section>
    <section className="cr-service-page-list"><div className="cr-container">{services.map(({ icon: Icon, ...service }, index) => <article className="cr-service-row" id={service.slug} key={service.slug}><span className="cr-service-row-number">0{index + 1}</span><div className="cr-service-row-icon"><Icon aria-hidden="true" /></div><div className="cr-service-row-main"><span className="cr-kicker">ENGINEERING / 0{index + 1}</span><h2>{service.title}</h2><p>{service.summary}</p><div className="cr-service-inline-list">{service.capabilities.slice(0, 3).map(x => <span key={x}><Check aria-hidden="true" />{x}</span>)}</div></div><Link className="cr-round-link" href={`/services/${service.slug}`} aria-label={`Read about ${service.title}`}><ArrowUpRight aria-hidden="true" /></Link></article>)}</div></section>
    <section className="cr-service-integration"><div className="cr-container cr-service-integration-inner"><div><span className="cr-kicker cr-kicker-light">BEYOND SILOS</span><h2>Custom hardware + software <em>integration.</em></h2></div><div><p>When a solution spans multiple disciplines, we help define the interfaces and bring each layer together—from sensors and firmware to APIs and applications.</p><Link className="cr-text-link cr-text-link-light" href="/contact">Talk about an integration challenge <ArrowUpRight aria-hidden="true" /></Link></div></div></section>
    <section className="cr-section cr-services-cta"><div className="cr-container cr-services-cta-inner"><span className="cr-kicker">NOT SURE WHERE TO START?</span><h2>Let&apos;s find the right<br /><em>engineering path.</em></h2><Link className="cr-button cr-button-dark" href="/contact">Tell us about the challenge <ArrowUpRight aria-hidden="true" /></Link></div></section>
  </main>;
}

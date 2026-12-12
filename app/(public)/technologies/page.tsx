import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Bot, Braces, CircuitBoard, CloudCog, Cpu, Network, ScanEye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Technologies',
  description: 'Explore the software, robotics, embedded, AI, cloud, and integration technologies behind CodeRobo’s two engineering divisions.',
};

const foundations = [
  { icon: Braces, number: '01', title: 'Software platforms', text: 'Web and mobile applications, enterprise systems, APIs, and scalable backend architecture.', division: 'SOFTWARE DEVELOPMENT' },
  { icon: CloudCog, number: '02', title: 'Cloud and connected systems', text: 'Cloud-based services, real-time applications, device connectivity, and operational data platforms.', division: 'SOFTWARE + ROBOTICS' },
  { icon: Cpu, number: '03', title: 'Embedded intelligence', text: 'Firmware, microcontrollers, real-time applications, and the software that connects sensing with control.', division: 'HUMANOID ROBOTICS' },
  { icon: ScanEye, number: '04', title: 'AI and perception', text: 'Computer vision, machine learning, and intelligent features designed for practical product contexts.', division: 'SOFTWARE + ROBOTICS' },
  { icon: Bot, number: '05', title: 'Robotics software and control', text: 'Robotics architecture, motion and control systems, simulation, and human-robot interaction.', division: 'HUMANOID ROBOTICS' },
  { icon: Network, number: '06', title: 'System integration', text: 'Hardware, software, sensors, APIs, and platforms connected through well-defined interfaces.', division: 'SOFTWARE + ROBOTICS' },
];

export default function TechnologiesPage() {
  return <main id="main-content" className="cr-page cr-technologies-page">
    <section className="cr-page-hero cr-container">
      <div className="cr-eyebrow"><span /> TECHNOLOGIES / SHARED ENGINEERING FOUNDATION</div>
      <h1>Intelligence across <em>digital and physical systems.</em></h1>
      <p>Our technology choices serve two divisions: advanced software development and humanoid robotics development. We shape each stack around the product, its users, and its operating environment.</p>
      <Link className="cr-button cr-button-dark" href="/contact">Discuss your project <ArrowUpRight aria-hidden="true" /></Link>
      <div className="cr-page-hero-code"><CircuitBoard aria-hidden="true" /><span>SOFTWARE<br />MEETS ROBOTICS</span><i>CR / TECH</i></div>
    </section>
    <section className="cr-tech-foundations">
      <div className="cr-container">
        <div className="cr-section-head"><div><span className="cr-kicker">CONNECTED CAPABILITIES</span><h2>Tools for the<br /><em>whole system.</em></h2></div><p>These are areas we work with and evaluate to meet project requirements. Specific technology choices depend on system constraints and goals.</p></div>
        <div className="cr-tech-grid">{foundations.map(({ icon: Icon, ...item }) => <article className="cr-tech-item" key={item.number}><div className="cr-tech-item-top"><span>{item.number}</span><Icon aria-hidden="true" /></div><span className="cr-kicker">{item.division}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div>
    </section>
    <section className="cr-tech-division-links"><div className="cr-container"><div><span className="cr-kicker cr-kicker-light">CHOOSE A DIVISION</span><h2>Start with the<br /><em>challenge you have.</em></h2></div><div className="cr-tech-link-list"><Link href="/services/software-development"><span>CODE ROBO SOFTWARE</span><strong>Advanced Software Development</strong><ArrowUpRight aria-hidden="true" /></Link><Link href="/services/humanoid-robotics"><span>CODE ROBO ROBOTICS</span><strong>Humanoid Robotics Development</strong><ArrowUpRight aria-hidden="true" /></Link></div></div></section>
  </main>;
}

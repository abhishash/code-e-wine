import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, Network, ScanEye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Development Areas',
  description: 'Illustrative robotics, connected systems, and intelligent control development areas CodeRobo can help engineer.',
};

const areas = [
  { n: '01', label: 'ROBOTICS / PERCEPTION', title: 'Perception-ready robotics', text: 'An illustrative development area combining machine vision, embedded compute, and robot control.', icon: ScanEye, tags: ['Robotics software', 'Computer vision', 'Embedded systems'] },
  { n: '02', label: 'INDUSTRIAL / IoT', title: 'Connected industrial assets', text: 'An illustrative system concept for equipment telemetry, edge connectivity, and operations visibility.', icon: Network, tags: ['IoT', 'Industrial automation', 'Cloud platforms'] },
  { n: '03', label: 'AI / CONTROL', title: 'Intelligent control platform', text: 'An illustrative software platform concept for contextual monitoring and coordinated control.', icon: BrainCircuit, tags: ['AI systems', 'Real-time software', 'System integration'] },
];

export default function ProjectsPage() {
  return <main id="main-content" className="cr-page cr-projects-page"><section className="cr-page-hero cr-container"><div className="cr-eyebrow"><span /> ENGINEERING / EXPLORATION AREAS</div><h1>Explore what intelligent systems can <em>make possible.</em></h1><p>These illustrative concept areas show the kinds of connected engineering challenges CodeRobo can help shape. They are not presented as completed client projects.</p><Link className="cr-button cr-button-dark" href="/contact">Bring us your idea <ArrowUpRight aria-hidden="true" /></Link><div className="cr-page-hero-code"><BrainCircuit aria-hidden="true" /><span>CONCEPTS<br />NOT CASE STUDIES</span><i>CR / 003</i></div></section><section className="cr-section"><div className="cr-container"><div className="cr-concept-grid cr-project-concept-grid">{areas.map(({ icon: Icon, ...area }) => <article className="cr-concept-card cr-project-card" key={area.n}><div className="cr-concept-art"><span className="cr-concept-gridlines" /><Icon aria-hidden="true" /><span className="cr-concept-crosshair">+</span><span className="cr-concept-label">{area.label}</span></div><div className="cr-concept-copy"><span className="cr-project-number">{area.n} / ILLUSTRATIVE AREA</span><h2>{area.title}</h2><p>{area.text}</p><div className="cr-chip-list">{area.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></div></section><section className="cr-project-note"><div className="cr-container"><strong>About these examples</strong><p>These are example development areas for discussion. CodeRobo does not claim that these concepts represent completed deployments or client outcomes.</p><Link className="cr-text-link cr-text-link-light" href="/contact">Discuss a specific challenge <ArrowUpRight aria-hidden="true" /></Link></div></section></main>;
}

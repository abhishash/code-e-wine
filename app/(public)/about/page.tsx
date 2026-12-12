import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Blocks, CircuitBoard, DraftingCompass, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About CodeRobo',
  description: 'CodeRobo is a technology and engineering company focused on advanced software development and humanoid robotics development.',
};

const principles = [
  { icon: DraftingCompass, title: 'Start with the system', text: 'Understand the environment, interfaces, and constraints before choosing a solution.' },
  { icon: Blocks, title: 'Integrate by design', text: 'Treat hardware, firmware, intelligence, and software as parts of one product.' },
  { icon: ShieldCheck, title: 'Engineer for use', text: 'Make reliability, usability, and validation part of the work from the beginning.' },
];

export default function AboutPage() {
  return <main id="main-content" className="cr-page cr-about-page">
    <section className="cr-page-hero cr-container"><div className="cr-eyebrow"><span /> ABOUT CODEROBO / TWO ENGINEERING DIVISIONS</div><h1>Engineering intelligent software. <em>Building the future of robotics.</em></h1><p>CodeRobo develops advanced digital solutions and explores intelligent humanoid technologies that connect software intelligence with the physical world.</p><Link className="cr-button cr-button-dark" href="/contact">Talk to our team <ArrowUpRight aria-hidden="true" /></Link><div className="cr-page-hero-code"><CircuitBoard aria-hidden="true" /><span>SOFTWARE<br />AND ROBOTICS</span><i>CR / 001</i></div></section>
    <section className="cr-about-statement"><div className="cr-container cr-about-statement-inner"><span className="cr-kicker cr-kicker-light">OUR POINT OF VIEW</span><h2>Engineering intelligence.<br /><em>Building tomorrow.</em></h2><p>CodeRobo is a technology and engineering company specializing in advanced software development and humanoid robotics. We design intelligent software platforms and custom digital solutions while exploring robotic technologies that connect intelligence with the physical world.</p></div></section>
    <section className="cr-section"><div className="cr-container"><div className="cr-section-head"><div><span className="cr-kicker">HOW WE THINK</span><h2>Engineering with<br /><em>the whole system in view.</em></h2></div><p>We bring a practical, integrated mindset to every engagement—whether the work starts with a device, a software platform, or an ambitious technical question.</p></div><div className="cr-principle-grid">{principles.map(({ icon: Icon, ...item }, i) => <article className="cr-principle" key={item.title}><span>0{i + 1} / PRINCIPLE</span><Icon aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

    <section className="cr-about-capabilities"><div className="cr-container cr-about-capabilities-inner"><div><span className="cr-kicker cr-kicker-light">A CONNECTED CAPABILITY SET</span><h2>One conversation.<br /><em>Many disciplines.</em></h2><p>From early architecture through integration and validation, CodeRobo works across the technology stack to help teams make their systems real.</p></div>
    
    <div className="cr-discipline-map"><span className="cr-map-core text-[11px]!">CODEROBO ENGINEERING</span><div className="cr-map-orbit"><span className="cr-map-item cr-map-one">ROBOTICS</span><span className="cr-map-item cr-map-two">EMBEDDED</span><span className="cr-map-item cr-map-three">AI / VISION</span><span className="cr-map-item cr-map-four">SOFTWARE</span><span className="cr-map-item cr-map-five">INDUSTRIAL</span><span className="cr-map-item cr-map-six">IoT</span></div><i className="cr-map-ring cr-map-ring-one" /><i className="cr-map-ring cr-map-ring-two" /></div></div>
    </section>

    <section className="cr-about-process"><div className="cr-container cr-about-process-inner"><div><span className="cr-kicker">READY TO EXPLORE</span><h2>Bring us the<br /><em>hard problem.</em></h2></div><div><p>Start with a system you want to build, a process you want to improve, or a technical question you need to answer. We&apos;ll help shape a practical next step.</p><Link className="cr-text-link" href="/contact">Start a conversation <ArrowRight aria-hidden="true" /></Link></div></div></section>
  </main>;
}

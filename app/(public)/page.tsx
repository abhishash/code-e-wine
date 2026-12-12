import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, BrainCircuit, CircuitBoard,
  Code2, Cpu, Factory, Network, Radio, ScanEye, ShieldCheck, Workflow,
} from 'lucide-react';
import { industries } from '@/components/site/service-data';

export const metadata: Metadata = {
  title: 'Engineering Intelligence. Building Tomorrow.',
  description: 'CodeRobo engineers advanced software and explores humanoid robotics, connecting digital intelligence with the physical world.',
  openGraph: { title: 'Engineering Intelligence. Building Tomorrow. | CodeRobo', description: 'Engineering intelligent software and developing the future of humanoid robotics.', images: [{ url: '/coderobo-logo.jpeg', width: 1600, height: 450, alt: 'CodeRobo - Innovation Continues' }] },
};

const heroImage = 'https://images.pexels.com/photos/40049041/pexels-photo-40049041.jpeg?auto=compress&cs=tinysrgb&w=2000';
const robotImage = 'https://images.pexels.com/photos/6019019/pexels-photo-6019019.jpeg?auto=compress&cs=tinysrgb&w=1400';

const systems = [
  { icon: Bot, label: '01 / ROBOTICS', title: 'Humanoid robotics', text: 'Architecture, motion control, sensing, perception, and human–machine interaction.', href: '/services/humanoid-robotics' },
  { icon: CircuitBoard, label: '02 / HARDWARE', title: 'Embedded systems', text: 'Firmware, microcontrollers, real-time applications, and hardware integration.', href: '/services/embedded-systems' },
  { icon: BrainCircuit, label: '03 / INTELLIGENCE', title: 'AI & intelligent systems', text: 'Machine learning and computer vision designed for practical applications.', href: '/services/ai-intelligent-systems' },
  { icon: Code2, label: '04 / SOFTWARE', title: 'Advanced software', text: 'Custom platforms, APIs, enterprise applications, and scalable backends.', href: '/services/software-development' },
  { icon: Factory, label: '05 / INDUSTRY', title: 'Industrial automation', text: 'Controls, sensors, smart manufacturing, and connected processes.', href: '/services/industrial-automation' },
  { icon: Radio, label: '06 / CONNECTIVITY', title: 'IoT solutions', text: 'Connected devices, real-time monitoring, gateways, and device platforms.', href: '/services/iot-solutions' },
];

const process = [
  ['01', 'Discover', 'Understand the problem, the people, and the operating environment.'],
  ['02', 'Design', 'Create technical architecture and system designs for the right solution.'],
  ['03', 'Develop', 'Engineer software, robotic systems, and intelligent technologies.'],
  ['04', 'Integrate', 'Bring sensors, controls, devices, and systems together.'],
  ['05', 'Test', 'Validate performance, reliability, and real-world behavior.'],
  ['06', 'Deliver', 'Deploy solutions and provide ongoing support as they evolve.'],
];

const concepts = [
  { label: 'CONCEPT AREA 01', title: 'Perception-ready robotics', text: 'An illustrative development area combining vision, embedded compute, and robot control.', icon: ScanEye },
  { label: 'CONCEPT AREA 02', title: 'Connected industrial assets', text: 'An illustrative system concept for device telemetry and operations visibility.', icon: Network },
  { label: 'CONCEPT AREA 03', title: 'Intelligent control platform', text: 'An illustrative software platform concept for monitoring and coordinated control.', icon: Workflow },
];

export default function HomePage() {
  return (
    <main id="main-content" className="cr-home">
      <section className="cr-hero">
        <div className="cr-hero-grid" aria-hidden="true" />
        <div className="cr-hero-copy cr-container">
          <div className="cr-eyebrow cr-eyebrow-light" data-hero-eyebrow><span /> ENGINEERING INTELLIGENT SOFTWARE / BUILDING THE FUTURE OF ROBOTICS</div>
          <h1 data-hero-title>Engineering Intelligence. <em>Building Tomorrow.</em></h1>
          <p data-hero-description>From advanced software engineering to humanoid robotics development, CodeRobo transforms ambitious ideas into intelligent technologies.</p>
          <div className="cr-hero-actions" data-hero-actions><Link className="cr-button cr-button-accent" href="#solutions">Explore Our Solutions <ArrowRight aria-hidden="true" /></Link><Link className="cr-button cr-button-outline" href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link></div>
          <div className="cr-hero-note" data-hero-proof><span className="cr-pulse" /> TWO DIVISIONS / ONE ENGINEERING MINDSET</div>
        </div>
        <div className="cr-hero-visual" aria-label="Humanoid robots displayed in a technology environment" data-hero-art>
          <video className="cr-hero-video" autoPlay muted loop playsInline preload="metadata" poster={heroImage} aria-hidden="true" tabIndex={-1}>
            <source src="/robotics-motion.mp4" type="video/mp4" />
          </video>
          <div className="cr-hero-image-shade" />
          <div className="cr-hero-ring cr-hero-ring-one" /><div className="cr-hero-ring cr-hero-ring-two" />
          <div className="cr-visual-coordinate">SYSTEMS / 01<br /><span>HUMAN-CENTERED ROBOTICS</span></div>
          <div className="cr-visual-card"><span className="cr-visual-card-icon"><Cpu /></span><span><small>ENGINEERING FOCUS</small><strong>Intelligence in the physical world</strong></span><ArrowUpRight aria-hidden="true" /></div>
          <span className="cr-visual-index">01 — 06</span>
        </div>
        <a className="cr-scroll-cue" href="#solutions"><span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" /></a>
        <div className="cr-hero-bottom-line" aria-hidden="true" />
      </section>

      <section className="cr-capability-strip" aria-label="Engineering disciplines">
        <div className="cr-container cr-capability-inner"><span>ADVANCED SOFTWARE DEVELOPMENT</span><i /><span>HUMANOID ROBOTICS</span><i /><span>AI & EMBEDDED INTELLIGENCE</span><i /><span>HARDWARE-SOFTWARE INTEGRATION</span></div>
      </section>

      <section className="cr-division-section" id="solutions">
        <div className="cr-container">
          <div className="cr-section-head"><div><span className="cr-kicker">CODEROBO / TWO CORE DIVISIONS</span><h2>Digital intelligence.<br /><em>Physical possibility.</em></h2></div><p>We build advanced software and develop humanoid robotics technologies, bringing equal focus to intelligent digital products and systems that interact with the world.</p></div>
          <div className="cr-division-grid">
            <article className="cr-division-card">
              <div className="cr-division-visual cr-division-software-visual" aria-hidden="true"><div className="cr-division-window"><div className="cr-division-window-bar"><i /><i /><i /><span>CODEROBO / SOFTWARE</span></div><div className="cr-division-code"><span>01&nbsp; <i>const</i> platform = <b>build</b>();</span><span>02&nbsp; platform.<b>scale</b>(withPurpose);</span><span>03&nbsp; intelligence.<b>connect</b>(toPeople);</span></div><div className="cr-division-window-foot">APPLICATIONS / CLOUD / AI</div></div></div>
              <div className="cr-division-content"><span className="cr-kicker">DIVISION 01 / CODE ROBO SOFTWARE</span><h3>Advanced software<br /><em>development.</em></h3><p>We engineer powerful, scalable, and intelligent software solutions that help businesses innovate, automate, and grow.</p><div className="cr-division-tags"><span>Custom platforms</span><span>Web & mobile</span><span>Enterprise systems</span><span>AI applications</span><span>Backend & cloud</span><span>Ongoing support</span></div><Link className="cr-text-link" href="/services/software-development">Explore software solutions <ArrowUpRight aria-hidden="true" /></Link></div>
            </article>
            <article className="cr-division-card">
              <div className="cr-division-visual cr-division-robotics-visual"><Image unoptimized={true} src={robotImage} alt="Humanoid robot at a technology exhibition" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>CODEROBO / ROBOTICS SYSTEMS</span><div className="cr-division-orbit" /></div>
              <div className="cr-division-content"><span className="cr-kicker">DIVISION 02 / CODE ROBO ROBOTICS</span><h3>Humanoid robotics<br /><em>development.</em></h3><p>We explore and develop humanoid robotic technologies through mechanical engineering, embedded systems, robotics software, AI, and intelligent control.</p><div className="cr-division-tags"><span>Robot architecture</span><span>Motion & control</span><span>Embedded systems</span><span>Sensor integration</span><span>Computer vision</span><span>Human-robot interaction</span></div><Link className="cr-text-link" href="/services/humanoid-robotics">Explore robotics development <ArrowUpRight aria-hidden="true" /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="cr-section cr-solutions" id="technologies">
        <div className="cr-container">
          <div className="cr-section-head" data-reveal-heading><div><span className="cr-kicker">TECHNOLOGIES / SHARED FOUNDATION</span><h2>One foundation.<br /><em>Many possibilities.</em></h2></div><p>These technology capabilities support both divisions, from the software platforms that power products to the embedded intelligence that connects them to the physical world.</p></div>
          <div className="cr-solution-grid" data-stagger>{systems.map(({ icon: Icon, ...item }) => <Link className="cr-solution-card" href={item.href} key={item.label} data-stagger-item><div className="cr-card-top"><span className="cr-card-icon"><Icon aria-hidden="true" /></span><span className="cr-card-label">{item.label}</span></div><h3>{item.title}</h3><p>{item.text}</p><span className="cr-card-link">Explore capability <ArrowUpRight aria-hidden="true" /></span></Link>)}</div>
        </div>
      </section>

      <section className="cr-robotics-section">
        <div className="cr-robotics-image"><Image src={"/code-robo.jpeg"} unoptimized={true} alt="A humanoid robot with detailed sensing and mechanical features" fill sizes="(max-width: 800px) 100vw, 50vw" /><div className="cr-image-label">ROBOTICS / PERCEPTION / CONTROL</div></div>
        <div className="cr-robotics-copy"><span className="cr-kicker cr-kicker-light">ROBOTICS / INTELLIGENCE IN MOTION</span><h2>Building intelligent <em>humanoid robots.</em></h2><p>Bringing together robotics engineering, embedded intelligence, AI, and advanced software to develop the next generation of humanoid robotic systems.</p><div className="cr-capability-list"><span><i /> Robot architecture</span><span><i /> Intelligent control</span><span><i /> Sensor technologies</span><span><i /> Motion intelligence</span><span><i /> Computer vision</span><span><i /> Human-robot interaction</span></div><Link className="cr-text-link cr-text-link-light" href="/services/humanoid-robotics">Explore humanoid robotics <ArrowUpRight aria-hidden="true" /></Link></div>
      </section>

      <section className="cr-section cr-embedded-section">
        <div className="cr-container cr-embedded-layout">
          <div className="cr-embedded-copy">
            <span className="cr-kicker">ENGINEERING / AT THE EDGE</span>
            <h2>Intelligence at<br />the <em>hardware level.</em></h2>
            <p>Reliable systems start with a clear understanding of the physical world. We build firmware and embedded applications that connect computation, sensing, and control.</p>
            <div className="cr-chip-list">{['Embedded C/C++', 'Microcontrollers', 'Firmware', 'RTOS', 'Sensors & actuators', 'Communication protocols', 'PCB integration', 'Hardware–software systems'].map(x => <span key={x}>{x}</span>)}
            </div>
            <Link className="cr-text-link" href="/services/embedded-systems">Explore embedded systems <ArrowUpRight aria-hidden="true" /></Link>
          </div>

          <div className="cr-board-visual" role="img" aria-label="Animated illustration of connected embedded system components">
            <div className="cr-board-orbit cr-orbit-a" />
            <div className="cr-board-orbit cr-orbit-b" />
            <div className="cr-board-node cr-node-main">
              <CircuitBoard />
              <span>EDGE COMPUTE</span>
            </div>
            <div className="cr-board-satellites">
              <div className="cr-board-node cr-node-one"><Cpu /><span>CONTROL</span></div>
              <div className="cr-board-node cr-node-two"><Radio /><span>CONNECTIVITY</span></div>
              <div className="cr-board-node cr-node-three"><ScanEye /><span>SENSING</span></div>
              <div className="cr-board-line cr-line-a" />
              <div className="cr-board-line cr-line-b" />
              <div className="cr-board-line cr-line-c" />
            </div>
            <span className="cr-board-caption">SYSTEM INTEGRATION / 02</span>
          </div>
        </div>
      </section>

      <section className="cr-section cr-software-section"><div className="cr-container"><div className="cr-section-head"><div><span className="cr-kicker">SOFTWARE / BUILT FOR THE SYSTEM</span><h2>Software that<br /><em>powers innovation.</em></h2></div><p>Custom applications, enterprise platforms, AI integrations, and cloud architecture that turn ambitious ideas into dependable digital products.</p></div><div className="cr-software-grid"><div className="cr-software-panel"><span className="cr-code-top"><i /><i /><i /> SYSTEMS / PLATFORM VIEW</span><div className="cr-code-lines" aria-hidden="true"><span><b>01</b> <i>const</i> system = <strong>connect</strong>(devices);</span><span><b>02</b> system.<strong>stream</strong>(telemetry);</span><span><b>03</b> <i>await</i> intelligence.<strong>interpret</strong>();</span><span><b>04</b> interface.<strong>respond</strong>(context);</span><span><b>05</b> <em>{'// software meets the physical world'}</em></span></div><div className="cr-code-footer"><span><i /> PLATFORM LAYERS</span><span>DEVICE → API → APPLICATION</span></div></div><div className="cr-software-points">{[['01', 'Custom software platforms', 'Full-stack products shaped around real workflows.'], ['02', 'Scalable backend architecture', 'APIs and services designed to grow with the system.'], ['03', 'AI-integrated applications', 'Intelligence connected to useful product experiences.'], ['04', 'Real-time interfaces', 'Responsive applications for live data and operations.']].map(([n, title, text]) => <div className="cr-software-point" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight aria-hidden="true" /></div>)}</div></div></div></section>

      <section className="cr-process-section"><div className="cr-container"><div className="cr-section-head cr-section-head-light"><div><span className="cr-kicker cr-kicker-light">OUR ENGINEERING PROCESS</span><h2>From complex challenge<br />to <em>integrated solution.</em></h2></div><p>Clear steps keep ambitious engineering grounded—so the system is understood, built, tested, and ready for the environment it serves.</p></div><div className="cr-process-grid">{process.map(([number, title, text]) => <article className="cr-process-step" key={number}><span>{number}</span><div className="cr-process-mark"><i /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="cr-section cr-industries" id="industries"><div className="cr-container cr-industries-layout"><div><span className="cr-kicker">APPLICATION CONTEXTS</span><h2>Engineering for<br /><em>real environments.</em></h2><p>Every industry brings different constraints. We build around the workflows, hardware, and people that make each system work.</p><Link className="cr-text-link" href="/contact">Discuss your application <ArrowUpRight aria-hidden="true" /></Link></div><div className="cr-industry-grid">{industries.map((industry, index) => <div className="cr-industry" key={industry}><span>0{index + 1}</span><strong>{industry}</strong><ArrowUpRight aria-hidden="true" /></div>)}</div></div></section>

      <section className="cr-section cr-concepts-section"><div className="cr-container"><div className="cr-section-head"><div><span className="cr-kicker">ILLUSTRATIVE DEVELOPMENT AREAS</span><h2>Ideas made tangible<br /><em>through engineering.</em></h2></div><p>These examples describe areas CodeRobo can help develop. They are concept categories, not claims of completed client projects.</p></div><div className="cr-concept-grid">{concepts.map(({ icon: Icon, ...item }) => <article className="cr-concept-card" key={item.label}><div className="cr-concept-art"><span className="cr-concept-gridlines" /><Icon aria-hidden="true" /><span className="cr-concept-crosshair">+</span><span className="cr-concept-label">{item.label}</span></div><div className="cr-concept-copy"><h3>{item.title}</h3><p>{item.text}</p><span>ILLUSTRATIVE CONCEPT</span></div></article>)}</div><Link className="cr-text-link" href="/projects">Explore development areas <ArrowUpRight aria-hidden="true" /></Link></div></section>

      <section className="cr-section cr-why-section"><div className="cr-container cr-why-layout"><div><span className="cr-kicker cr-kicker-light">WHY CODEROBO</span><h2>One team for the<br /><em>whole system.</em></h2><p>Bring one subsystem or the complete challenge. We work across disciplines to make the pieces fit and the technology practical.</p><Link className="cr-text-link cr-text-link-light" href="/about">About our approach <ArrowUpRight aria-hidden="true" /></Link></div><div className="cr-why-points">{[['01', 'Hardware + software expertise'], ['02', 'End-to-end engineering'], ['03', 'Custom technology development'], ['04', 'Scalable system architecture'], ['05', 'Innovation grounded in application']].map(([n, text]) => <div key={n}><span>{n}</span><strong>{text}</strong><ShieldCheck aria-hidden="true" /></div>)}</div></div></section>

      <section className="cr-final-cta"><div className="cr-container cr-final-inner"><span className="cr-kicker cr-kicker-light">YOUR NEXT ENGINEERING CHALLENGE</span><h2>Let&apos;s engineer<br /><em>something extraordinary.</em></h2><p>Have an ambitious technology idea? Let&apos;s turn your vision into an intelligent, connected, and scalable solution.</p><div className="cr-hero-actions"><Link className="cr-button cr-button-accent" href="/contact">Discuss your project <ArrowRight aria-hidden="true" /></Link><Link className="cr-button cr-button-outline" href="/contact#contact-form">Contact our team <ArrowUpRight aria-hidden="true" /></Link></div><span className="cr-final-coordinate">CODEROBO / BUILDING WHAT COMES NEXT</span></div></section>
    </main>
  );
}

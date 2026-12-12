import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageSquareText } from 'lucide-react';
import ContactForm from '@/components/common/contact-form';

export const metadata: Metadata = {
  title: 'Contact CodeRobo',
  description: 'Tell CodeRobo about your robotics, embedded systems, AI, IoT, automation, or software engineering project.',
};

export default function ContactPage() {
  return <main id="main-content" className="cr-page cr-contact-page">
    <section className="cr-page-hero cr-container"><div className="cr-eyebrow"><span /> CONTACT / START A CONVERSATION</div><h1>Bring us your <em>engineering challenge.</em></h1><p>Have a clear brief or an early technical question? Tell us what you&apos;re looking to build and we&apos;ll help identify a practical next step.</p><a className="cr-text-link" href="mailto:hello@codeewine.dev">hello@codeewine.dev <ArrowUpRight aria-hidden="true" /></a><div className="cr-page-hero-code"><MessageSquareText aria-hidden="true" /><span>PROJECT<br />INQUIRIES</span><i>CR / HELLO</i></div></section>
    <section className="cr-contact-section"><div className="cr-container cr-contact-section-inner"><div className="cr-contact-aside"><span className="cr-kicker">TELL US WHAT YOU HAVE IN MIND</span><h2>Good systems<br />start with a <em>conversation.</em></h2><p>Share the goal, the context, and any constraints you already know. We&apos;ll get back to you about a useful next step.</p><div className="cr-contact-detail"><span><Mail aria-hidden="true" /></span><div><small>EMAIL</small><a href="mailto:hello@codeewine.dev">hello@codeewine.dev</a></div><ArrowUpRight aria-hidden="true" /></div><div className="cr-contact-detail"><span><MapPin aria-hidden="true" /></span><div><small>WHAT WE WORK ON</small><p>Robotics · Embedded · AI · Software · IoT</p></div></div><div className="cr-contact-aside-note"><i /> Project details are sent using the site&apos;s existing contact form.</div></div><div className="cr-contact-form-wrap"><div className="cr-form-heading"><div><span className="cr-kicker">PROJECT INQUIRY</span><h2>Let&apos;s talk about your project.</h2></div><span className="cr-form-required">* REQUIRED</span></div><ContactForm /></div></div></section>
    <section className="cr-contact-bottom"><div className="cr-container"><span className="cr-kicker cr-kicker-light">STILL SHAPING THE IDEA?</span><p>That&apos;s a good place to start. We can help map the technical questions before implementation begins.</p><Link className="cr-text-link cr-text-link-light" href="/services">Explore our capabilities <ArrowUpRight aria-hidden="true" /></Link></div></section>
  </main>;
}

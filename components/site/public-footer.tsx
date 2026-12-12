import Link from 'next/link';
import { ArrowUpRight, CircuitBoard } from 'lucide-react';
import CopyrightNotice from '@/app/copyright-notice';
import BrandLogo from './brand-logo';

export default function PublicFooter() {
  return (
    <footer className="cr-footer">
      <div className="cr-footer-main cr-container">
        <div className="cr-footer-brand-block">
          <BrandLogo footer />
          <p>Engineering Intelligent Software. Building the Future of Robotics.</p>
        </div>
        <div className="cr-footer-col"><span>EXPLORE</span><Link href="/about">About CodeRobo</Link><Link href="/technologies">Technologies</Link><Link href="/services">All capabilities</Link><Link href="/projects">Development areas</Link></div>
        <div className="cr-footer-col"><span>OUR DIVISIONS</span><Link href="/services/software-development">Software development</Link><Link href="/services/humanoid-robotics">Humanoid robotics</Link><Link href="/services/embedded-systems">Embedded systems</Link><Link href="/services/ai-intelligent-systems">AI & intelligent systems</Link></div>
        <div className="cr-footer-contact"><span>HAVE A CHALLENGE?</span><h3>Let&apos;s engineer<br />the next step.</h3><Link href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link><a href="mailto:hello@codeewine.dev">hello@codeewine.dev</a></div>
      </div>
      <div className="cr-footer-bottom cr-container"><CopyrightNotice /><span>Intelligent systems. Thoughtful engineering.</span><CircuitBoard aria-hidden="true" /></div>
    </footer>
  );
}

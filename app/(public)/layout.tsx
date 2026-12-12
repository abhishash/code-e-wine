import type { Metadata } from 'next';
import PublicHeader from '@/components/site/public-header';
import PublicFooter from '@/components/site/public-footer';
import ChatLauncher from '@/components/site/chat-launcher';
import PageAnimations from '@/components/animations/PageAnimations';
import '../coderobo.css';

export const metadata: Metadata = {
  title: { default: 'CodeRobo | Software and Humanoid Robotics', template: '%s | CodeRobo' },
  description: 'CodeRobo engineers advanced software and explores humanoid robotics, connecting intelligent digital products with the physical world.',
  openGraph: { type: 'website', siteName: 'CodeRobo', title: 'CodeRobo | Software and Humanoid Robotics', description: 'Engineering intelligent software and building the future of humanoid robotics.', images: [{ url: '/coderobo-logo.jpeg', width: 1600, height: 450, alt: 'CodeRobo - Innovation Continues' }] },
  twitter: { card: 'summary_large_image', title: 'CodeRobo | Software and Humanoid Robotics', description: 'Engineering intelligent software and building the future of humanoid robotics.' },
};

export default function PublicLayout({ children }: LayoutProps<'/'>) {
  return <><a className="cr-skip-link" href="#main-content">Skip to content</a><PublicHeader /><PageAnimations>{children}</PageAnimations><PublicFooter /><ChatLauncher /></>;
}

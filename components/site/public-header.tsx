'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from './brand-logo';

export default function PublicHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 800) setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`cr-header${pathname === '/' ? ' is-home' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <div className="cr-header-inner">
        <BrandLogo onClick={closeMenu} />
        <button className="cr-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="cr-main-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="cr-main-nav" className={`cr-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} onClick={closeMenu}>Home</Link>
          <Link href="/about" aria-current={pathname.startsWith('/about') ? 'page' : undefined} onClick={closeMenu}>About Us</Link>
          <Link href="/services/software-development" aria-current={pathname === '/services/software-development' ? 'page' : undefined} onClick={closeMenu}>Software Development</Link>
          <Link href="/services/humanoid-robotics" aria-current={pathname === '/services/humanoid-robotics' ? 'page' : undefined} onClick={closeMenu}>Humanoid Robotics</Link>
          <Link href="/technologies" aria-current={pathname.startsWith('/technologies') ? 'page' : undefined} onClick={closeMenu}>Technologies</Link>
          <Link href="/projects" aria-current={pathname.startsWith('/projects') ? 'page' : undefined} onClick={closeMenu}>Projects</Link>
          <Link href="/contact" aria-current={pathname.startsWith('/contact') ? 'page' : undefined} onClick={closeMenu}>Contact</Link>
          <Link className="cr-mobile-cta" href="/contact" onClick={closeMenu}>Start a project <ArrowUpRight aria-hidden="true" /></Link>
        </nav>
        <Link className="cr-header-cta" href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </header>
  );
}


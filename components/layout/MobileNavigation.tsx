'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [worksOpen, setWorksOpen] = useState(false);

  const close = () => {
    setOpen(false);
    setAboutOpen(false);
    setWorksOpen(false);
  };

  return (
    <>
      <button
        className="bh-mobile-trigger"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="bh-mobile-drawer"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <div className="bh-mobile-layer">
          <button
            className="bh-mobile-backdrop"
            type="button"
            aria-label="Close navigation"
            onClick={close}
          />
          <nav id="bh-mobile-drawer" className="bh-mobile-drawer" aria-label="Mobile navigation">
            <div className="bh-mobile-drawer-head">
              <span>Menu</span>
              <button type="button" onClick={close} aria-label="Close navigation">×</button>
            </div>

            <Link href="/" onClick={close}>Home</Link>
            <Link href="/campaigns" onClick={close}>Campaigns</Link>

            <div className="bh-mobile-group">
              <button type="button" onClick={() => setAboutOpen((value) => !value)} aria-expanded={aboutOpen}>
                About Us <span>{aboutOpen ? '−' : '+'}</span>
              </button>
              {aboutOpen && (
                <div className="bh-mobile-submenu">
                  <Link href="/about/what-we-do" onClick={close}>What We Do</Link>
                  <Link href="/about/where-we-work" onClick={close}>Where We Work</Link>
                </div>
              )}
            </div>

            <div className="bh-mobile-group">
              <button type="button" onClick={() => setWorksOpen((value) => !value)} aria-expanded={worksOpen}>
                Our Works <span>{worksOpen ? '−' : '+'}</span>
              </button>
              {worksOpen && (
                <div className="bh-mobile-submenu">
                  <Link href="/events" onClick={close}>Our Events</Link>
                  <Link href="/volunteer" onClick={close}>Become a Volunteer</Link>
                </div>
              )}
            </div>

            <Link href="/contact" onClick={close}>Contacts</Link>
            <Link className="bh-mobile-donate" href="/donate" onClick={close}>Donate Now <span>↗</span></Link>
          </nav>
        </div>
      )}
    </>
  );
}

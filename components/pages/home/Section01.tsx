import Link from 'next/link';

/**
 * Home hero. Replaces the Slider Revolution (sr7-*) markup, which used fixed
 * pixel positions calculated by the slider's JavaScript and could not adapt to
 * small screens. Plain responsive HTML/CSS instead (styles: .bh-hero in app/page.css).
 */
export default function Section01() {
  return (
    <section className="bh-hero" aria-labelledby="bh-hero-title">
      <div className="bh-hero__card">
        <div className="bh-hero__text">
          <p className="bh-hero__eyebrow">Being Hope</p>
          <h1 id="bh-hero-title" className="bh-hero__title">
            Give <span className="bh-hero__hl">Hope<img className="bh-hero__spark" src="/assets/fdec06b46041.png" alt="" width={35} height={38} /></span>
            <br />To Children
            <br />In Need.
          </h1>
          <div className="bh-hero__actions">
            <Link className="bh-hero__btn bh-hero__btn--solid" href="/donate">Donate Now</Link>
            <Link className="bh-hero__btn bh-hero__btn--ghost" href="/contact">Contact Us</Link>
          </div>
        </div>
        <div className="bh-hero__media">
          <img src="/assets/75756e065f7a.jpg" alt="Smiling children looking up at the camera" width={806} height={620} />
        </div>
      </div>
    </section>
  );
}

import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01Donation from '@/components/pages/donate/Section01Donation';
import Section02 from '@/components/pages/donate/Section02';

export const metadata: Metadata = { title: "Donate – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterMain" fixer={true} fixerTitle="Donate">
      <BodyClass value="wp-singular page-template-default page page-id-2577 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page chrome no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-2577 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary">
          <main id="main" className="site-main">
            <article id="post-2577" className="post-2577 page type-page status-publish hentry">
              <Section01Donation />
              <Section02 />
            </article>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

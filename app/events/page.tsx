import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01 from '@/components/pages/events/Section01';

export const metadata: Metadata = { title: "Our Events – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterMain" fixer={true} fixerTitle="Our Events">
      <BodyClass value="wp-singular page-template page-template-template-homepage page-template-template-homepage-php page page-id-2596 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-2596 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary" className="content-area">
          <main id="main" className="site-main">
            <Section01 />
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01WeNeedYour from '@/components/pages/volunteer/Section01WeNeedYour';
import Section02WeNeedYour from '@/components/pages/volunteer/Section02WeNeedYour';

export const metadata: Metadata = { title: "Become a Volunteer – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterMain" fixer={true} fixerTitle="Become a Volunteer">
      <BodyClass value="wp-singular page-template page-template-template-homepage page-template-template-homepage-php page page-id-214 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page chrome no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-214 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary" className="content-area">
          <main id="main" className="site-main">
            <div data-elementor-type="wp-page" data-elementor-id="214" className="elementor elementor-214">
              <Section01WeNeedYour />
              <Section02WeNeedYour />
            </div>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01HowItWorks from '@/components/pages/what-we-do/Section01HowItWorks';
import Section02VolunteerOpportunitiesNow from '@/components/pages/what-we-do/Section02VolunteerOpportunitiesNow';
import Section03 from '@/components/pages/what-we-do/Section03';
import Section04Testimonials from '@/components/pages/what-we-do/Section04Testimonials';

export const metadata: Metadata = { title: "What We Do – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterMain" fixer={true} fixerTitle="What We Do">
      <BodyClass value="wp-singular page-template page-template-template-homepage page-template-template-homepage-php page page-id-207 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page chrome no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-207 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary" className="content-area">
          <main id="main" className="site-main">
            <div data-elementor-type="wp-page" data-elementor-id="207" className="elementor elementor-207">
              <Section01HowItWorks />
              <Section02VolunteerOpportunitiesNow />
              <Section03 />
              <Section04Testimonials />
            </div>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

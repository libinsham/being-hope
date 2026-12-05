import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01OurCoreValues from '@/components/pages/where-we-work/Section01OurCoreValues';
import Section02BringingHopeTo from '@/components/pages/where-we-work/Section02BringingHopeTo';
import Section03VolunteerOpportunitiesNow from '@/components/pages/where-we-work/Section03VolunteerOpportunitiesNow';
import Section04 from '@/components/pages/where-we-work/Section04';

export const metadata: Metadata = { title: "Where We Work – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterMain" fixer={true} fixerTitle="Where We Work">
      <BodyClass value="wp-singular page-template page-template-template-homepage page-template-template-homepage-php page page-id-209 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page chrome no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-209 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary" className="content-area">
          <main id="main" className="site-main">
            <div data-elementor-type="wp-page" data-elementor-id="209" className="elementor elementor-209">
              <Section01OurCoreValues />
              <Section02BringingHopeTo />
              <Section03VolunteerOpportunitiesNow />
              <Section04 />
            </div>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

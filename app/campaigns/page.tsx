import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01Campaigns from '@/components/pages/campaigns/Section01Campaigns';
import Section02HonoraryMayorFundraiser from '@/components/pages/campaigns/Section02HonoraryMayorFundraiser';

export const metadata: Metadata = { title: "Campaigns – Being Hope" };

export default function Page() {
  return (
    <SiteChrome footer="FooterCampaigns" fixer={true} fixerTitle="Campaigns">
      <BodyClass value="wp-singular page-template-default page page-id-199 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page chrome no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-199 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary">
          <main id="main" className="site-main">
            <article id="post-199" className="post-199 page type-page status-publish hentry">
              <Section01Campaigns />
              <Section02HonoraryMayorFundraiser />
            </article>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

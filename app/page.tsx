import './page.css';
import type { Metadata } from 'next';
import SiteChrome from '@/components/layout/SiteChrome';
import BodyClass from '@/components/layout/BodyClass';
import Section01 from '@/components/pages/home/Section01';
import Section02 from '@/components/pages/home/Section02';
import Section03NonProfitCharity from '@/components/pages/home/Section03NonProfitCharity';
import Section04GiftOf36 from '@/components/pages/home/Section04GiftOf36';
import Section05HowWeHelp from '@/components/pages/home/Section05HowWeHelp';
import Section06OurCoreValues from '@/components/pages/home/Section06OurCoreValues';
import Section07WeNeedYour from '@/components/pages/home/Section07WeNeedYour';
import Section08YourStory from '@/components/pages/home/Section08YourStory';
import Section09FromOurBlog from '@/components/pages/home/Section09FromOurBlog';

export const metadata: Metadata = { title: "Being Hope – Give Hope To Children In Need" };

export default function Page() {
  return (
    <SiteChrome footer="FooterHome" fixer={false}>
      <BodyClass value="wp-singular page-template page-template-template-homepage page-template-template-homepage-php page page-id-195 wp-custom-logo wp-embed-responsive wp-theme-kidhope wp-child-theme-demo-child tribe-js give-test-mode give-page gecko no-wc-breadcrumb kidhope-give-single-form-sidebar-left etb-header etb-footer etb-template-kidhope etb-stylesheet-demo-child elementor-default elementor-kit-6 elementor-page elementor-page-195 has-scrollbar e--ua-blink e--ua-chrome e--ua-webkit" />
    <div id="content" className="site-content" tabIndex={-1}>
      <div className="col-full">
        <div id="primary" className="content-area">
          <main id="main" className="site-main">
            <div data-elementor-type="wp-page" data-elementor-id="195" className="elementor elementor-195">
              <Section01 />
              <Section02 />
              <Section03NonProfitCharity />
              <Section04GiftOf36 />
              <Section05HowWeHelp />
              <Section06OurCoreValues />
              <Section07WeNeedYour />
              <Section08YourStory />
          
            </div>
          </main>
        </div>
      </div>
    </div>
    </SiteChrome>
  );
}

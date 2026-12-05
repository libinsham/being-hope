import MobileNavigation from './MobileNavigation';
import Link from 'next/link';

export default function Header() {
  return (
    <header
  id="masthead"
  className="bh-header"
  itemScope
  itemType="https://schema.org/WPHeader"
>
      <div data-elementor-type="wp-post" data-elementor-id="240" className="elementor elementor-240">
        <div className="elementor-element elementor-element-edf2adc e-con-full e-flex e-con e-parent e-lazyloaded" data-id="edf2adc" data-element_type="container">
          <div className="elementor-element elementor-element-d64bd65 e-con-full e-flex e-con e-child" data-id="d64bd65" data-element_type="container">
            <div className="elementor-element elementor-element-d4a10bd elementor-widget elementor-widget-kidhope-site-logo" data-id="d4a10bd" data-element_type="widget" data-widget_type="kidhope-site-logo.default">
              <div className="elementor-widget-container">
                <div className="kidhope-site-logo">
                  <Link data-elementor-open-lightbox="" className="elementor-clickable" href="/">
                    <div className="kidhope-site-logo-set">
                      <div className="kidhope-site-logo-container">

                      
<img
  className="kidhope-site-logo-img"
  src="/assets/9cbff5e56d6c.svg"
  alt="Being Hope"
/>

                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="elementor-element elementor-element-2434fe4 e-con-full e-flex e-con e-child" data-id="2434fe4" data-element_type="container">
            <div className="elementor-element elementor-element-6181e92 elementor-hidden-tablet elementor-hidden-mobile_extra elementor-hidden-mobile kidhope-style-menu-special-divider-no kidhope-nav-menu-sm-divider-no elementor-widget elementor-widget-kidhope-nav-menu" data-id="6181e92" data-element_type="widget" data-widget_type="kidhope-nav-menu.default">
              <div className="elementor-widget-container">
                <div className="elementor-nav-menu-wrapper">
                  <nav className="main-navigation" role="navigation" aria-label="Primary Navigation">
                    <div className="primary-navigation">
                      <ul id="menu-1-6181e92" className="menu">
                        <li id="menu-item-190" className="menu-item menu-item-type-custom menu-item-object-custom current-menu-ancestor current-menu-parent menu-item-190">
                          <Link href="/">
                            <span className="menu-title">Home</span>
                          </Link>
                       
                        </li>
                        <li id="menu-item-200" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-200">
                          <Link href="/campaigns">
                            <span className="menu-title">Campaigns</span>
                          </Link>
                          {" "}
                          
                        </li>
                        <li id="menu-item-204" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children bh-has-sub menu-item-204">
                          <span className="bh-nav-parent" tabIndex={0}>
                            <span className="menu-title">About Us</span>
                            <i className="bh-caret" aria-hidden="true" />
                          </span>
                          <ul className="bh-submenu">
                            <li><Link href="/about/what-we-do">What We Do</Link></li>
                            <li><Link href="/about/where-we-work">Where We Work</Link></li>
                          </ul>
                          </li>
                        <li id="menu-item-213" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children bh-has-sub menu-item-213">
                          <span className="bh-nav-parent" tabIndex={0}>
                            <span className="menu-title">Our Works</span>
                            <i className="bh-caret" aria-hidden="true" />
                          </span>
                          <ul className="bh-submenu">
                            <li><Link href="/events">Our Events</Link></li>
                            <li><Link href="/volunteer">Become a Volunteer</Link></li>
                          </ul>
                          </li>
                  
                        <li id="menu-item-228" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-228">
                          <Link href="/contact">
                            <span className="menu-title">Contacts</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-element-9397a5a elementor-hidden-desktop elementor-hidden-laptop elementor-hidden-tablet_extra kidhope-canvas-menu-layout-2 elementor-widget elementor-widget-kidhope-menu-canvas sf-hidden" data-id="9397a5a" data-element_type="widget" data-widget_type="kidhope-menu-canvas.default"></div>
          </div>
          <div className="elementor-element elementor-element-33e35d8 e-con-full elementor-hidden-mobile e-flex e-con e-child" data-id="33e35d8" data-element_type="container">
            <div className="elementor-element elementor-element-45077dc elementor-widget elementor-widget-kidhope-header-group" data-id="45077dc" data-element_type="widget" data-widget_type="kidhope-header-group.default">
              <div className="elementor-widget-container">
                <div className="elementor-header-group-wrapper">
                  <div className="header-group-action">
                    <div className="site-header-search">
                      <a href="#" className="button-search-popup">
                        <i className="kidhope-icon-search-01"></i>
                      </a>
                    </div>
                    <div className="site-header-account">
                      <a href="#">
                        <i className="kidhope-icon-user-01"></i>
                      </a>
                      <div className="account-dropdown"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-element-8f8283f elementor-button-default elementor-widget elementor-widget-button" data-id="8f8283f" data-element_type="widget" data-widget_type="button.default">
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <Link className="elementor-button elementor-button-link elementor-size-sm" href="/donate">
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">Donate Now</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MobileNavigation />
    </header>
  );
}

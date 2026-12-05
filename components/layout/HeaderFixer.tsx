import Link from 'next/link';

export default function HeaderFixer({ title = 'Contact Us' }: { title?: string }) {
  return (
    <div className="header-width-fixer">
      <div data-elementor-type="wp-post" data-elementor-id="233" className="elementor elementor-233">
        <div className="elementor-element elementor-element-80e7ca8 e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="80e7ca8" data-element_type="container">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-fb1066e elementor-widget elementor-widget-kidhope-breadcrumb" data-id="fb1066e" data-element_type="widget" data-widget_type="kidhope-breadcrumb.default">
              <div className="elementor-widget-container">
                <div className="breadcrumb" vocab="https://schema.org/">
                  <h1 className="kidhope-title">{title}</h1>
                  <div className="breadcrumb-listItem">
                    <span property="itemListElement">
                      <Link property="item" title="Go to Being Hope." href="/" className="home">
                        <span property="name"> Beinghope</span>
                      </Link>
                    </span>
                    {" "}{">"}{" "}
                    <span property="itemListElement">
                      <span property="name" className="post post-page current-item">{title}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

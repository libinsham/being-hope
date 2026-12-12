
export default function Section02() {
  return (
    <div className="entry-content">
      <div data-elementor-type="wp-page" data-elementor-id="2577" className="elementor elementor-2577">
        <div className="elementor-element elementor-element-3a934f1 e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="3a934f1" data-element_type="container">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-c621f1e give-form-style-show-notice-yes elementor-widget elementor-widget-kidhope-give-form" data-id="c621f1e" data-element_type="widget" data-widget_type="kidhope-give-form.default">
              <div className="elementor-widget-container">
                <div id="give-form-31-wrap" className="give-form-wrap give-display-onpage">
                  <div className="give_error give_warning sf-hidden" id="give_error_test_mode"></div>
                  <form id="give-form-31-1" className="give-form give-form-31 give-form-type-multi" data-id="31-1" data-currency_symbol="₹" data-currency_code="USD" data-currency_position="before" data-thousands_separator="," data-decimal_separator="." data-number_decimals="2" method="post">
                    <span className="give-hidden" style={{"display": "none !important"}}></span>
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <input type="hidden" />
                    <div className="give-total-wrap">
                      <div className="give-donation-amount form-row-wide">
                        <span className="give-currency-symbol give-currency-position-before">₹</span>
                        <label className="give-hidden sf-hidden" htmlFor="give-amount">Donation Amount:</label>
                        <input className="give-text-input give-amount-top" id="give-amount" name="give-amount" type="text" inputMode="decimal" placeholder="" defaultValue="100.00" autoComplete="off" />
                      </div>
                    </div>
                    <ul id="give-donation-level-button-wrap" className="give-donation-levels-wrap give-list-inline">
                      <li>
                        <button type="button" data-price-id="0" className="give-donation-level-btn give-btn give-btn-level-0" value="10.00" data-default="0">₹10.00</button>
                      </li>
                      <li>
                        <button type="button" data-price-id="1" className="give-donation-level-btn give-btn give-btn-level-1" value="25.00" data-default="0">₹25.00</button>
                      </li>
                      <li>
                        <button type="button" data-price-id="2" className="give-donation-level-btn give-btn give-btn-level-2" value="50.00" data-default="0">₹50.00</button>
                      </li>
                      <li>
                        <button type="button" data-price-id="3" className="give-donation-level-btn give-btn give-btn-level-3 give-default-level" value="100.00" data-default="1">₹100.00</button>
                      </li>
                      <li>
                        <button type="button" data-price-id="5" className="give-donation-level-btn give-btn give-btn-level-5" value="250.00" data-default="0">₹250.00</button>
                      </li>
                      <li>
                        <button type="button" data-price-id="custom" className="give-donation-level-btn give-btn give-btn-level-custom" value="custom">Custom Amount</button>
                      </li>
                    </ul>
                    <fieldset id="give-payment-mode-select">
                      <legend className="give-payment-mode-label">
                        Select Payment Method{" "}
                        <span className="give-loading-text" style={{"display": "none"}}></span>
                      </legend>
                      <div id="give-payment-mode-wrap">
                        <ul id="give-gateway-radio-list">
                          <li className="give-gateway-option-selected">
                            <input type="radio" name="payment-mode" className="give-gateway" id="give-gateway-manual-31-1" defaultValue="manual" defaultChecked />
                            {" "}
                            <label htmlFor="give-gateway-manual-31-1" className="give-gateway-option" id="give-gateway-option-manual">Test Donation</label>
                          </li>
                          <li>
                            <input type="radio" name="payment-mode" className="give-gateway" id="give-gateway-offline-31-1" defaultValue="offline" />
                            {" "}
                            <label htmlFor="give-gateway-offline-31-1" className="give-gateway-option" id="give-gateway-option-offline">Offline Donation</label>
                          </li>
                        </ul>
                      </div>
                    </fieldset>
                    <div id="give_purchase_form_wrap">
                      <fieldset id="give_checkout_user_info">
                        <legend>Personal Info</legend>
                        <p id="give-first-name-wrap" className="form-row form-row-first form-row-responsive">
                          <label className="give-label" htmlFor="give-first">
                            First Name{" "}
                            <span className="give-required-indicator">*</span>
                            {" "}
                            <span className="give-tooltip hint--top hint--medium hint--bounce" aria-label="First Name is used to personalize your donation record." rel="tooltip">
                              <i className="give-icon give-icon-question"></i>
                            </span>
                          </label>
                          {" "}
                          <input className="give-input required" type="text" name="give_first" autoComplete="given-name" placeholder="First Name" id="give-first" defaultValue="" required aria-required="true" />
                        </p>
                        <p id="give-last-name-wrap" className="form-row form-row-last form-row-responsive">
                          <label className="give-label" htmlFor="give-last">
                            Last Name{" "}
                            <span className="give-tooltip hint--top hint--medium hint--bounce" aria-label="Last Name is used to personalize your donation record." rel="tooltip">
                              <i className="give-icon give-icon-question"></i>
                            </span>
                          </label>
                          {" "}
                          <input className="give-input" type="text" name="give_last" autoComplete="family-name" id="give-last" placeholder="Last Name" defaultValue="" />
                        </p>
                        <p id="give-email-wrap" className="form-row form-row-wide">
                          <label className="give-label" htmlFor="give-email">
                            Email Address{" "}
                            <span className="give-required-indicator">*</span>
                            {" "}
                            <span className="give-tooltip hint--top hint--medium hint--bounce" aria-label="We will send the donation receipt to this address." rel="tooltip">
                              <i className="give-icon give-icon-question"></i>
                            </span>
                          </label>
                          {" "}
                          <input className="give-input required" type="email" name="give_email" autoComplete="email" placeholder="Email Address" id="give-email" defaultValue="" required aria-required="true" />
                        </p>
                      </fieldset>
                      <fieldset id="give_purchase_submit" className="give-donation-submit">
                        <p id="give-final-total-wrap" className="form-wrap">
                          <span className="give-donation-total-label">Donation Total:</span>
                          {" "}
                          <span className="give-final-total-amount" data-total="100.00">₹ 100.00</span>
                        </p>
                        <input type="hidden" />
                        <input type="hidden" />
                        <div className="give-submit-button-wrap give-clearfix">
                          <input type="submit" className="give-submit give-btn" id="give-purchase-button" name="give-purchase" defaultValue="Donate Now" data-before-validation-label="Donate Now" />
                          <span className="give-loading-animation sf-hidden"></span>
                        </div>
                      </fieldset>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

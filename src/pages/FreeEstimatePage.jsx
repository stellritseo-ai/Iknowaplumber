import ElementorPageShell from '../components/ElementorPageShell';
import { ThemeSiteTitle, HfePageTitle } from '../components/PageBannerWidgets';

export default function FreeEstimatePage() {
  return (
    <ElementorPageShell pageId={1389} title="Free Estimate" isHome={false}>
    <div className="elementor-element elementor-element-419f4928 e-con-full e-flex e-con e-parent" data-id="419f4928" data-element_type="container" data-e-type="container">
      <div className="elementor-element elementor-element-3d0ed5f2 e-con-full e-flex e-con e-child" data-id="3d0ed5f2" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
        <div className="elementor-element elementor-element-395f33ee e-con-full e-flex e-con e-child" data-id="395f33ee" data-element_type="container" data-e-type="container">
          <ThemeSiteTitle id="41d26a16" />
          <HfePageTitle id="71e2c7be" title="Free Estimate" />
 
        </div>
      </div>
    </div>
    <div className="elementor-element elementor-element-2b8de72 e-con-full e-flex e-con e-parent" data-id="2b8de72" data-element_type="container" data-e-type="container">
      <div className="elementor-element elementor-element-9cb640d e-con-full e-flex e-con e-child" data-id="9cb640d" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
        <div className="elementor-element elementor-element-1f101de elementor-widget elementor-widget-heading" data-id="1f101de" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
          <h2 className="elementor-heading-title elementor-size-default">Please fill out this form. We will contact you as soon as possible.</h2>
 
        </div>
        <div className="elementor-element elementor-element-04dae3b elementor-button-align-center elementor-widget elementor-widget-form" data-id="04dae3b" data-element_type="widget" data-e-type="widget" data-settings={"{\"step_next_label\":\"Next\",\"step_previous_label\":\"Previous\",\"button_width\":\"100\",\"step_type\":\"number_text\",\"step_icon_shape\":\"circle\"}"} data-widget_type="form.default">
          <form className="elementor-form" method="post" name="New Form" aria-label="New Form">
            <input type="hidden" name="post_id" defaultValue="1389" />
            <input type="hidden" name="form_id" defaultValue="04dae3b" />
            <input type="hidden" name="referer_title" defaultValue="Free Estimate" />
            <input type="hidden" name="queried_id" defaultValue="1389" />
            <div className="elementor-form-fields-wrapper elementor-labels-above">
              <div className="elementor-field-type-text elementor-field-group elementor-column elementor-field-group-name elementor-col-50">
                <label htmlFor="form-field-name" className="elementor-field-label">
 First Name							
                </label>
                <input size="1" type="text" name="form_fields[name]" id="form-field-name" className="elementor-field elementor-size-md  elementor-field-textual" placeholder="First Name" />
              </div>
              <div className="elementor-field-type-text elementor-field-group elementor-column elementor-field-group-field_f178d61 elementor-col-50">
                <label htmlFor="form-field-field_f178d61" className="elementor-field-label">
 Last Name							
                </label>
                <input size="1" type="text" name="form_fields[field_f178d61]" id="form-field-field_f178d61" className="elementor-field elementor-size-md  elementor-field-textual" placeholder="Last Name" />
              </div>
              <div className="elementor-field-type-email elementor-field-group elementor-column elementor-field-group-email elementor-col-50 elementor-field-required">
                <label htmlFor="form-field-email" className="elementor-field-label">
 Email							
                </label>
                <input size="1" type="email" name="form_fields[email]" id="form-field-email" className="elementor-field elementor-size-md  elementor-field-textual" placeholder="Email" required />
              </div>
              <div className="elementor-field-type-number elementor-field-group elementor-column elementor-field-group-field_dc934c2 elementor-col-50 elementor-field-required">
                <label htmlFor="form-field-field_dc934c2" className="elementor-field-label">
 Phone							
                </label>
                <input type="number" name="form_fields[field_dc934c2]" id="form-field-field_dc934c2" className="elementor-field elementor-size-md  elementor-field-textual" placeholder="Phone Number" required min="" max="" />
              </div>
              <div className="elementor-field-type-select elementor-field-group elementor-column elementor-field-group-field_83ae026 elementor-col-100 elementor-field-required">
                <label htmlFor="form-field-field_83ae026" className="elementor-field-label">
 Select Service							
                </label>
                <div className="elementor-field elementor-select-wrapper remove-before ">
                  <div className="select-caret-down-wrapper">
                    <svg aria-hidden="true" className="e-font-icon-svg e-eicon-caret-down" viewBox="0 0 571.4 571.4" xmlns="http://www.w3.org/2000/svg">
                      <path d="M571 393Q571 407 561 418L311 668Q300 679 286 679T261 668L11 418Q0 407 0 393T11 368 36 357H536Q550 357 561 368T571 393Z" />
                    </svg>
 
                  </div>
                  <select name="form_fields[field_83ae026]" id="form-field-field_83ae026" className="elementor-field-textual elementor-size-md" required>
                    <option value="Repair Services">Repair Services</option>
                    <option value="Installation & Remodeling">Installation & Remodeling</option>
                    <option value="New Construction">New Construction</option>
                    <option value="Water Purification">Water Purification</option>
                  </select>
                </div>
              </div>
              <div className="elementor-field-type-textarea elementor-field-group elementor-column elementor-field-group-field_271707c elementor-col-100">
                <label htmlFor="form-field-field_271707c" className="elementor-field-label">
 Message							
                </label>
                <textarea className="elementor-field-textual elementor-field  elementor-size-md" name="form_fields[field_271707c]" id="form-field-field_271707c" rows="4" placeholder="Message" />
 
              </div>
              <div className="elementor-field-group elementor-column elementor-field-type-submit elementor-col-100 e-form__buttons">
                <button className="elementor-button elementor-size-lg" type="submit">
                  <span className="elementor-button-content-wrapper">
                    <span className="elementor-button-text">Send Now</span>
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
    </ElementorPageShell>
  );
}

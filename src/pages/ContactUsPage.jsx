import ElementorPageShell from '../components/ElementorPageShell';
import { ThemeSiteTitle, HfePageTitle } from '../components/PageBannerWidgets';

export default function ContactUsPage() {
  return (
    <ElementorPageShell pageId={136} title="Contact Us" isHome={false}>
    <div className="elementor-element elementor-element-5641fe1a e-con-full e-flex e-con e-parent" data-id="5641fe1a" data-element_type="container" data-e-type="container">
      <div className="elementor-element elementor-element-71f61468 e-con-full e-flex e-con e-child" data-id="71f61468" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
        <div className="elementor-element elementor-element-30659348 e-con-full e-flex e-con e-child" data-id="30659348" data-element_type="container" data-e-type="container">
          <ThemeSiteTitle id="53844ceb" />
          <HfePageTitle id="31e5146e" title="Contact Us" />
 
        </div>
      </div>
    </div>
    <div className="elementor-element elementor-element-ed98498 e-con-full e-flex e-con e-parent" data-id="ed98498" data-element_type="container" data-e-type="container">
      <div className="elementor-element elementor-element-570c9dc e-con-full e-flex e-con e-child" data-id="570c9dc" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
        <div className="elementor-element elementor-element-e70a9f0 e-con-full e-flex e-con e-child" data-id="e70a9f0" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
          <div className="elementor-element elementor-element-498b651 elementor-widget elementor-widget-heading" data-id="498b651" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
            <h2 className="elementor-heading-title elementor-size-default">Get In Touch</h2>
 
          </div>
          <div className="elementor-element elementor-element-b74d039 elementor-widget elementor-widget-text-editor" data-id="b74d039" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
            <p>Fell free to contact with us for Any kind of query.</p>
          </div>
          <div className="elementor-element elementor-element-385b9e5 e-con-full e-flex e-con e-child" data-id="385b9e5" data-element_type="container" data-e-type="container">
            <div className="elementor-element elementor-element-5bc0f64 e-con-full e-flex e-con e-child" data-id="5bc0f64" data-element_type="container" data-e-type="container">
              <div className="elementor-element elementor-element-37be2de elementor-button-align-stretch elementor-widget elementor-widget-form" data-id="37be2de" data-element_type="widget" data-e-type="widget" data-settings={"{\"step_next_label\":\"Next\",\"step_previous_label\":\"Previous\",\"button_width\":\"100\",\"step_type\":\"number_text\",\"step_icon_shape\":\"circle\"}"} data-widget_type="form.default">
                <form className="elementor-form" method="post" name="New Form" aria-label="New Form">
                  <input type="hidden" name="post_id" defaultValue="136" />
                  <input type="hidden" name="form_id" defaultValue="37be2de" />
                  <input type="hidden" name="referer_title" defaultValue="Contact Us" />
                  <input type="hidden" name="queried_id" defaultValue="136" />
                  <div className="elementor-form-fields-wrapper elementor-labels-above">
                    <div className="elementor-field-type-text elementor-field-group elementor-column elementor-field-group-name elementor-col-50">
                      <input size="1" type="text" name="form_fields[name]" id="form-field-name" className="elementor-field elementor-size-sm  elementor-field-textual" placeholder="Name" />
                    </div>
                    <div className="elementor-field-type-email elementor-field-group elementor-column elementor-field-group-email elementor-col-50 elementor-field-required">
                      <input size="1" type="email" name="form_fields[email]" id="form-field-email" className="elementor-field elementor-size-sm  elementor-field-textual" placeholder="Email" required />
                    </div>
                    <div className="elementor-field-type-tel elementor-field-group elementor-column elementor-field-group-field_46c1de4 elementor-col-50 elementor-field-required">
                      <input size="1" type="tel" name="form_fields[field_46c1de4]" id="form-field-field_46c1de4" className="elementor-field elementor-size-sm  elementor-field-textual" placeholder="Phone" required pattern="[0-9()#&+*-=.]+" title="Only numbers and phone characters (#, -, *, etc) are accepted." />
                    </div>
                    <div className="elementor-field-type-text elementor-field-group elementor-column elementor-field-group-field_c8f5fbb elementor-col-50 elementor-field-required">
                      <input size="1" type="text" name="form_fields[field_c8f5fbb]" id="form-field-field_c8f5fbb" className="elementor-field elementor-size-sm  elementor-field-textual" placeholder="Address" required />
                    </div>
                    <div className="elementor-field-type-select elementor-field-group elementor-column elementor-field-group-field_78bd0ac elementor-col-100 elementor-field-required">
                      <div className="elementor-field elementor-select-wrapper remove-before ">
                        <div className="select-caret-down-wrapper">
                          <svg aria-hidden="true" className="e-font-icon-svg e-eicon-caret-down" viewBox="0 0 571.4 571.4" xmlns="http://www.w3.org/2000/svg">
                            <path d="M571 393Q571 407 561 418L311 668Q300 679 286 679T261 668L11 418Q0 407 0 393T11 368 36 357H536Q550 357 561 368T571 393Z" />
                          </svg>
 
                        </div>
                        <select name="form_fields[field_78bd0ac]" id="form-field-field_78bd0ac" className="elementor-field-textual elementor-size-sm" required>
                          <option value="Repair Services">Repair Services</option>
                          <option value="Installation & Remodeling">Installation & Remodeling</option>
                          <option value="New Construction">New Construction</option>
                          <option value="Water Purification">Water Purification</option>
                        </select>
                      </div>
                    </div>
                    <div className="elementor-field-type-textarea elementor-field-group elementor-column elementor-field-group-message elementor-col-100">
                      <textarea className="elementor-field-textual elementor-field  elementor-size-sm" name="form_fields[message]" id="form-field-message" rows="4" placeholder="Message" />
 
                    </div>
                    <div className="elementor-field-group elementor-column elementor-field-type-submit elementor-col-100 e-form__buttons">
                      <button className="elementor-button elementor-size-sm" type="submit">
                        <span className="elementor-button-content-wrapper">
                          <span className="elementor-button-text">Send Now</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="elementor-element elementor-element-126dc47 e-con-full e-flex e-con e-child" data-id="126dc47" data-element_type="container" data-e-type="container">
              <div className="elementor-element elementor-element-543eb10 e-con-full e-flex e-con e-child" data-id="543eb10" data-element_type="container" data-e-type="container">
                <div className="elementor-element elementor-element-7c5cd22 e-con-full e-flex e-con e-child" data-id="7c5cd22" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
                  <div className="elementor-element elementor-element-638c4f8 elementor-position-inline-start elementor-mobile-position-block-start elementor-view-default elementor-widget elementor-widget-icon-box" data-id="638c4f8" data-element_type="widget" data-e-type="widget" data-widget_type="icon-box.default">
                    <div className="elementor-icon-box-wrapper">
                      <div className="elementor-icon-box-icon">
                        <a href="tel:%20(708)%20551-8296" className="elementor-icon" tabIndex={-1} aria-label="Phone Number">
                          <svg className="ekit-svg-icon icon-phone1" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                            <path d="M25.288 20.225c-0.656-0.681-1.444-1.044-2.281-1.044-0.831 0-1.625 0.356-2.313 1.038l-2.131 2.125c-0.175-0.094-0.35-0.181-0.519-0.269-0.244-0.119-0.475-0.238-0.669-0.356-2-1.269-3.819-2.925-5.556-5.063-0.844-1.069-1.412-1.963-1.825-2.875 0.556-0.506 1.069-1.031 1.569-1.537 0.188-0.188 0.381-0.387 0.569-0.575 1.419-1.419 1.419-3.256 0-4.675l-1.844-1.844c-0.206-0.206-0.425-0.425-0.625-0.644-0.406-0.419-0.831-0.85-1.269-1.256-0.656-0.65-1.438-0.994-2.263-0.994s-1.619 0.344-2.294 0.994c-0.006 0.006-0.006 0.006-0.013 0.013l-2.294 2.319c-0.863 0.862-1.356 1.919-1.462 3.138-0.163 1.975 0.419 3.806 0.863 5.013 1.094 2.95 2.731 5.688 5.169 8.619 2.956 3.531 6.519 6.319 10.581 8.288 1.556 0.738 3.625 1.606 5.944 1.756 0.144 0.006 0.288 0.013 0.425 0.013 1.563 0 2.869-0.563 3.9-1.675 0.006-0.012 0.019-0.019 0.025-0.031 0.35-0.425 0.756-0.813 1.181-1.225 0.288-0.275 0.587-0.569 0.875-0.869 0.669-0.694 1.019-1.506 1.019-2.337 0-0.837-0.356-1.644-1.038-2.319l-3.725-3.725zM27.706 27.337c-0.006 0-0.006 0.006 0 0-0.262 0.281-0.531 0.538-0.825 0.825-0.438 0.419-0.887 0.856-1.306 1.35-0.681 0.731-1.488 1.075-2.538 1.075-0.1 0-0.206 0-0.313-0.006-2.006-0.131-3.869-0.913-5.269-1.581-3.825-1.85-7.181-4.475-9.969-7.806-2.294-2.781-3.837-5.35-4.856-8.1-0.625-1.681-0.856-2.994-0.756-4.225 0.069-0.787 0.369-1.444 0.931-2.006l2.3-2.3c0.331-0.313 0.681-0.481 1.025-0.481 0.425 0 0.769 0.256 0.987 0.475 0.006 0.006 0.013 0.013 0.019 0.019 0.412 0.388 0.806 0.781 1.219 1.206 0.206 0.219 0.425 0.431 0.644 0.656l1.844 1.844c0.719 0.719 0.719 1.375 0 2.094-0.194 0.194-0.387 0.394-0.581 0.581-0.569 0.581-1.106 1.119-1.694 1.65-0.012 0.012-0.025 0.019-0.031 0.031-0.581 0.581-0.475 1.15-0.35 1.531 0.006 0.019 0.012 0.037 0.019 0.063 0.481 1.162 1.156 2.256 2.181 3.556l0.006 0.006c1.863 2.294 3.831 4.087 6 5.456 0.275 0.175 0.563 0.319 0.831 0.45 0.244 0.119 0.475 0.238 0.669 0.356 0.025 0.012 0.056 0.031 0.081 0.050 0.231 0.113 0.444 0.169 0.669 0.169 0.563 0 0.913-0.35 1.025-0.469l2.313-2.313c0.231-0.231 0.594-0.506 1.019-0.506 0.419 0 0.762 0.262 0.975 0.494 0.006 0.006 0.006 0.006 0.012 0.012l3.719 3.719c0.688 0.7 0.688 1.406 0 2.125zM17.294 8.012c1.769 0.3 3.375 1.137 4.662 2.419s2.113 2.894 2.419 4.662c0.075 0.444 0.456 0.756 0.9 0.756 0.056 0 0.1-0.006 0.156-0.012 0.5-0.081 0.831-0.556 0.75-1.056-0.363-2.144-1.375-4.094-2.925-5.638-1.544-1.544-3.5-2.563-5.637-2.925-0.5-0.081-0.969 0.25-1.056 0.744-0.094 0.487 0.231 0.969 0.731 1.050zM31.962 14.519c-0.6-3.525-2.262-6.731-4.813-9.287s-5.762-4.213-9.288-4.813c-0.494-0.088-0.956 0.25-1.044 0.744-0.081 0.5 0.25 0.969 0.75 1.056 3.15 0.531 6.019 2.025 8.3 4.3 2.281 2.281 3.769 5.156 4.3 8.3 0.075 0.444 0.456 0.756 0.9 0.756 0.056 0 0.1-0.006 0.156-0.012 0.488-0.081 0.825-0.556 0.738-1.044z" />
                          </svg>
 
                        </a>
                      </div>
                      <div className="elementor-icon-box-content">
                        <h3 className="elementor-icon-box-title">
                          <a href="tel:%20(708)%20551-8296">
 Phone Number						
                          </a>
                        </h3>
                        <p className="elementor-icon-box-description">
 (832) 427-1674 Or (832) 745-9284					
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="elementor-element elementor-element-5c43727 e-con-full e-flex e-con e-child" data-id="5c43727" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
                  <div className="elementor-element elementor-element-79ec895 elementor-position-inline-start elementor-mobile-position-block-start elementor-view-default elementor-widget elementor-widget-icon-box" data-id="79ec895" data-element_type="widget" data-e-type="widget" data-widget_type="icon-box.default">
                    <div className="elementor-icon-box-wrapper">
                      <div className="elementor-icon-box-icon">
                        <a href="tel:%20(708)%20551-8296" className="elementor-icon" tabIndex={-1} aria-label="Email Address">
                          <svg className="ekit-svg-icon icon-email1" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                            <path d="M30.887 30.9c0 0 0-14.113 0-18.813 0-0.194-0.244-0.438-0.481-0.619l-4.919-3.569v-3.944c0-0.388-0.325-0.65-0.65-0.65h-5.606l-2.856-2.081c-0.194-0.131-0.519-0.131-0.719 0l-2.856 2.081h-5.606c-0.388 0-0.65 0.325-0.65 0.65v3.9l-4.981 3.619c-0.294 0.181-0.481 0.419-0.481 0.619 0 4.731 0 18.938 0 18.938 0 0.369 0.294 0.625 0.6 0.65 0.019 0 0.031 0 0.050 0h28.5c0.419-0.006 0.656-0.331 0.656-0.781zM29.65 13.256v16.475l-10.756-8.613 10.756-7.863zM29.169 12.113l-3.681 2.681v-5.388l3.681 2.706zM15.988 2.456l1.144 0.844h-2.294l1.15-0.844zM24.188 4.606v11.137l-8.2 5.975-8.2-5.975v-11.137h16.4zM2.325 13.256l10.756 7.862-10.756 8.663v-16.525zM6.55 14.844l-3.775-2.75 3.775-2.744v5.494zM3.494 30.438l10.631-8.556 1.469 1.075c0.281 0.212 0.494 0.212 0.781 0l1.469-1.075 10.694 8.556h-25.044zM11.631 7.794h8.781v1.237h-8.781v-1.237zM11.631 11.762h8.781v1.238h-8.781v-1.238zM11.631 15.731h8.781v1.238h-8.781v-1.238z" />
                          </svg>
 
                        </a>
                      </div>
                      <div className="elementor-icon-box-content">
                        <h3 className="elementor-icon-box-title">
                          <a href="tel:%20(708)%20551-8296">
 Email Address						
                          </a>
                        </h3>
                        <p className="elementor-icon-box-description">
 Iknowaplumber_inc2021@outlook.com					
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="elementor-element elementor-element-8f3c77d e-con-full e-flex e-con e-child" data-id="8f3c77d" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
                  <div className="elementor-element elementor-element-d1ea7ba elementor-position-inline-start elementor-mobile-position-block-start elementor-view-default elementor-widget elementor-widget-icon-box" data-id="d1ea7ba" data-element_type="widget" data-e-type="widget" data-widget_type="icon-box.default">
                    <div className="elementor-icon-box-wrapper">
                      <div className="elementor-icon-box-icon">
                        <a href="tel:%20(708)%20551-8296" className="elementor-icon" tabIndex={-1} aria-label="Address">
                          <svg aria-hidden="true" className="e-font-icon-svg e-fas-map-marked-alt" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
                            <path d="M288 0c-69.59 0-126 56.41-126 126 0 56.26 82.35 158.8 113.9 196.02 6.39 7.54 17.82 7.54 24.2 0C331.65 284.8 414 182.26 414 126 414 56.41 357.59 0 288 0zm0 168c-23.2 0-42-18.8-42-42s18.8-42 42-42 42 18.8 42 42-18.8 42-42 42zM20.12 215.95A32.006 32.006 0 0 0 0 245.66v250.32c0 11.32 11.43 19.06 21.94 14.86L160 448V214.92c-8.84-15.98-16.07-31.54-21.25-46.42L20.12 215.95zM288 359.67c-14.07 0-27.38-6.18-36.51-16.96-19.66-23.2-40.57-49.62-59.49-76.72v182l192 64V266c-18.92 27.09-39.82 53.52-59.49 76.72-9.13 10.77-22.44 16.95-36.51 16.95zm266.06-198.51L416 224v288l139.88-55.95A31.996 31.996 0 0 0 576 426.34V176.02c0-11.32-11.43-19.06-21.94-14.86z" />
                          </svg>
 
                        </a>
                      </div>
                      <div className="elementor-icon-box-content">
                        <h3 className="elementor-icon-box-title">
                          <a href="tel:%20(708)%20551-8296">
 Address						
                          </a>
                        </h3>
                        <p className="elementor-icon-box-description">
 8618 Majesticbrook Dr, Houston, TX 77095, USA					
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="elementor-element elementor-element-6c18ee8 e-con-full e-flex e-con e-child" data-id="6c18ee8" data-element_type="container" data-e-type="container" data-settings={"{\"background_background\":\"classic\"}"}>
                  <div className="elementor-element elementor-element-0cad10c elementor-position-inline-start elementor-mobile-position-block-start elementor-view-default elementor-widget elementor-widget-icon-box" data-id="0cad10c" data-element_type="widget" data-e-type="widget" data-widget_type="icon-box.default">
                    <div className="elementor-icon-box-wrapper">
                      <div className="elementor-icon-box-icon">
                        <a href="tel:%20(708)%20551-8296" className="elementor-icon" tabIndex={-1} aria-label="Working Hours">
                          <svg className="ekit-svg-icon icon-hours-support" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.929 18.843l-0.805 0.782c-0.114 0.11-0.178 0.262-0.178 0.421v0.334c0 0.324 0.263 0.586 0.586 0.586h4.809c0.324 0 0.587-0.263 0.587-0.586v-0.432c0-0.324-0.262-0.586-0.587-0.586h-2.657l0.073-0.067c1.737-1.673 2.966-2.99 2.966-4.705 0-1.371-0.891-2.755-2.883-2.755-0.869 0-1.721 0.279-2.398 0.785-0.22 0.165-0.296 0.46-0.183 0.711l0.148 0.327c0.072 0.159 0.21 0.278 0.379 0.324 0.168 0.046 0.348 0.015 0.491-0.085 0.435-0.304 0.883-0.458 1.332-0.458 0.873 0 1.316 0.434 1.316 1.285-0.012 1.153-0.968 2.187-2.998 4.12zM19.695 11.977c-0.016-0.001-0.031-0.002-0.047-0.002h-0.179c-0.192 0-0.371 0.094-0.481 0.251l-3.592 5.14c-0.069 0.099-0.106 0.216-0.106 0.336v0.412c0 0.324 0.262 0.586 0.586 0.586h3.28v1.679c0 0.324 0.262 0.586 0.586 0.586h0.56c0.324 0 0.587-0.263 0.587-0.586v-1.679h0.578c0.324 0 0.587-0.263 0.587-0.586v-0.381c0-0.324-0.263-0.586-0.587-0.586h-0.578v-4.585c0-0.324-0.263-0.586-0.587-0.586h-0.56c-0.016 0-0.032 0.001-0.048 0.002zM19.157 17.146h-1.771c0.45-0.653 1.219-1.774 1.771-2.603v2.603zM16.022 29.863c-6.902 0-12.517-5.615-12.517-12.517 0-6.536 5.035-11.916 11.43-12.47v1.995c0 0.142 0.078 0.272 0.203 0.339 0.057 0.030 0.119 0.045 0.18 0.045 0.075 0 0.15-0.022 0.214-0.065l4.531-3.044c0.106-0.071 0.17-0.191 0.17-0.319s-0.064-0.247-0.17-0.319l-4.531-3.044c-0.118-0.079-0.269-0.087-0.394-0.020s-0.203 0.197-0.203 0.339v1.548c-7.795 0.559-13.966 7.079-13.966 15.014 0 8.301 6.753 15.054 15.054 15.054 3.843 0 7.502-1.448 10.302-4.077l-1.736-1.849c-2.328 2.186-5.37 3.39-8.566 3.39zM28.872 9.5c-0.519-0.848-1.125-1.649-1.802-2.38l-1.861 1.723c0.563 0.608 1.068 1.275 1.499 1.98l2.164-1.324zM28.425 15.646l2.514-0.341c-0.134-0.988-0.368-1.966-0.695-2.905l-2.396 0.833c0.271 0.78 0.465 1.592 0.577 2.413zM24.656 5.013c-0.816-0.573-1.692-1.065-2.604-1.464l-1.017 2.324c0.757 0.332 1.485 0.741 2.164 1.217l1.457-2.077zM25.692 25.295l1.959 1.612c0.634-0.77 1.192-1.605 1.66-2.482l-2.238-1.194c-0.389 0.729-0.854 1.424-1.381 2.064zM28.503 18.314c-0.063 0.828-0.209 1.65-0.434 2.445l2.441 0.69c0.27-0.956 0.446-1.946 0.522-2.942l-2.53-0.193z" />
                          </svg>
 
                        </a>
                      </div>
                      <div className="elementor-icon-box-content">
                        <h3 className="elementor-icon-box-title">
                          <a href="tel:%20(708)%20551-8296">
 Working Hours						
                          </a>
                        </h3>
                        <p className="elementor-icon-box-description">
 24 Hours a Day, 7 Days a Week					
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="elementor-element elementor-element-2e7e3fb e-con-full e-flex e-con e-child" data-id="2e7e3fb" data-element_type="container" data-e-type="container">
            <div className="elementor-element elementor-element-ec6da18 elementor-widget elementor-widget-google_maps" data-id="ec6da18" data-element_type="widget" data-e-type="widget" data-widget_type="google_maps.default">
              <div className="elementor-custom-embed">
                <iframe loading="lazy" src="https://maps.google.com/maps?q=8618%20Majesticbrook%20Dr%2C%20Houston%2C%20TX%2077095%2C%20USA&t=m&z=10&output=embed&iwloc=near" title="8618 Majesticbrook Dr, Houston, TX 77095, USA" aria-label="8618 Majesticbrook Dr, Houston, TX 77095, USA" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </ElementorPageShell>
  );
}

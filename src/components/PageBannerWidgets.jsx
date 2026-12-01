import { Link } from 'react-router-dom';

export function ThemeSiteTitle({ id }) {
  return (
    <div
      className={`elementor-element elementor-element-${id} elementor-widget elementor-widget-theme-site-title elementor-widget-heading`}
      data-id={id}
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="theme-site-title.default"
    >
      <h2 className="elementor-heading-title elementor-size-default">
        <Link to="/">I Know A Plumber, INC</Link>
      </h2>
    </div>
  );
}

export function HfePageTitle({ id, title }) {
  return (
    <div
      className={`elementor-element elementor-element-${id} elementor-widget elementor-widget-page-title elementor-widget-hfe-page-title`}
      data-id={id}
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="page-title.default"
    >
      <div className="hfe-page-title hfe-page-title-wrapper elementor-widget-heading">
        <h2 className="elementor-heading-title elementor-size-default">{title}</h2>
      </div>
    </div>
  );
}

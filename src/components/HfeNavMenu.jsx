import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MENU_ITEMS = [
  { id: 138, label: 'Home', to: '/' },
  { id: 139, label: 'About Us', to: '/about-us' },
  {
    id: 143,
    label: 'Services',
    to: '/plumbing',
    children: [
      { id: 1247, label: 'Plumbing', to: '/plumbing' },
      { id: 1246, label: 'Installation and Repair', to: '/installation-and-repair' },
      { id: 1245, label: 'Construction Services', to: '/construction-services' },
      { id: 1244, label: 'Water Purification', to: '/water-purification' },
    ],
  },
  { id: 141, label: 'Our Work', to: '/our-work' },
  { id: 142, label: 'Reviews', to: '/reviews' },
  { id: 140, label: 'Contact Us', to: '/contact-us' },
];

export default function HfeNavMenu() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  );
  const navRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const onChange = (e) => {
      setIsCompact(e.matches);
      if (!e.matches) {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    setIsCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const isPathActive = (to) => {
    const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
    const cleanTo = to.replace(/\/+$/, '') || '/';
    return cleanPath === cleanTo;
  };

  return (
    <div
      ref={navRef}
      className="elementor-element elementor-element-377dacb hfe-nav-menu__align-right hfe-submenu-icon-arrow hfe-submenu-animation-none hfe-link-redirect-child hfe-nav-menu__breakpoint-tablet elementor-widget elementor-widget-navigation-menu"
      data-id="377dacb"
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="navigation-menu.default"
    >
      <div className="elementor-widget-container">
        <div
          className="hfe-nav-menu hfe-layout-horizontal hfe-nav-menu-layout horizontal hfe-pointer__none"
          data-layout="horizontal"
        >
          <div
            role="button"
            className={`hfe-nav-menu__toggle elementor-clickable${mobileOpen ? ' hfe-active-menu' : ''}`}
            tabIndex={0}
            aria-label="Menu Toggle"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setMobileOpen((prev) => !prev);
              }
            }}
          >
            <span className="screen-reader-text">Menu</span>
            <div className="hfe-nav-menu-icon">
              {mobileOpen ? (
                <svg
                  aria-hidden="true"
                  className="e-font-icon-svg e-far-times-circle"
                  viewBox="0 0 512 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm101.8-262.2L295.6 256l62.2 62.2c4.7 4.7 4.7 12.3 0 17l-22.6 22.6c-4.7 4.7-12.3 4.7-17 0L256 295.6l-62.2 62.2c-4.7 4.7-12.3 4.7-17 0l-22.6-22.6c-4.7-4.7-4.7-12.3 0-17l62.2-62.2-62.2-62.2c-4.7-4.7-4.7-12.3 0-17l22.6-22.6c4.7-4.7 12.3-4.7 17 0l62.2 62.2 62.2-62.2c4.7-4.7 12.3-4.7 17 0l22.6 22.6c4.7 4.7 4.7 12.3 0 17z" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="e-font-icon-svg e-fas-bars"
                  viewBox="0 0 448 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z" />
                </svg>
              )}
            </div>
          </div>

          <nav
            className={`hfe-nav-menu__layout-horizontal hfe-nav-menu__submenu-arrow${
              isCompact ? ' hfe-dropdown' : ''
            }${mobileOpen ? ' menu-is-active' : ''}`}
            aria-label="Main Navigation"
          >
            <ul id="menu-1-377dacb" className="hfe-nav-menu">
              {MENU_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const childActive = hasChildren
                  ? item.children.some((c) => isPathActive(c.to))
                  : false;
                const active = isPathActive(item.to) || childActive;

                if (hasChildren) {
                  return (
                    <li
                      key={item.id}
                      id={`menu-item-${item.id}`}
                      className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children parent hfe-has-submenu hfe-creative-menu${
                        active ? ' current-menu-item' : ''
                      }${servicesOpen ? ' sub-menu-open' : ''}`}
                    >
                      <div
                        className="hfe-has-submenu-container"
                        tabIndex={0}
                        role="button"
                        aria-haspopup="true"
                        aria-expanded={servicesOpen}
                        onClick={(e) => {
                          e.preventDefault();
                          setServicesOpen((prev) => !prev);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setServicesOpen((prev) => !prev);
                          }
                        }}
                      >
                        <a
                          href={item.to}
                          className="hfe-menu-item"
                          onClick={(e) => e.preventDefault()}
                        >
                          {item.label}
                          <span className="hfe-menu-toggle sub-arrow hfe-menu-child-0">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 320 512"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z" />
                            </svg>
                          </span>
                        </a>
                      </div>
                      <ul className="sub-menu">
                        {item.children.map((sub) => {
                          const subActive = isPathActive(sub.to);
                          return (
                            <li
                              key={sub.id}
                              id={`menu-item-${sub.id}`}
                              className={`menu-item menu-item-type-post_type menu-item-object-page hfe-creative-menu${
                                subActive ? ' current-menu-item' : ''
                              }`}
                            >
                              <Link
                                to={sub.to}
                                className={`hfe-sub-menu-item${
                                  subActive ? ' hfe-sub-menu-item-active' : ''
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    id={`menu-item-${item.id}`}
                    className={`menu-item menu-item-type-post_type menu-item-object-page parent hfe-creative-menu${
                      active ? ' current-menu-item' : ''
                    }`}
                  >
                    <Link to={item.to} className="hfe-menu-item">
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

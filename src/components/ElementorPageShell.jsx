import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

function parseDataSettings(el) {
  const raw = el.getAttribute('data-settings');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default function ElementorPageShell({ pageId, title, isHome = false, children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    document.title = isHome ? 'I Know A Plumber, INC' : `${title} – I Know A Plumber, INC`;
    document.body.className = `elementor-default elementor-kit-6 elementor-page elementor-page-${pageId}`;
    window.scrollTo(0, 0);
  }, [pageId, title, isHome]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cleanups = [];

    // 1. Scroll-triggered entrance animations
    const animatedEls = Array.from(root.querySelectorAll('.elementor-invisible'));
    if (animatedEls.length > 0) {
      const animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const settings = parseDataSettings(el);
            const animName = settings.animation || settings._animation || 'fadeIn';
            el.classList.remove('elementor-invisible');
            el.classList.add('animated', animName);
            animObserver.unobserve(el);
          });
        },
        { threshold: 0.01 }
      );
      animatedEls.forEach((el) => animObserver.observe(el));
      cleanups.push(() => animObserver.disconnect());
    }

    // 2. Animated counters
    const counterEls = Array.from(root.querySelectorAll('.elementor-counter-number'));
    if (counterEls.length > 0) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const toVal = parseFloat(el.getAttribute('data-to-value') || '0');
            const fromVal = parseFloat(el.getAttribute('data-from-value') || '0');
            const duration = parseInt(el.getAttribute('data-duration') || '2000', 10);
            const delimiter = el.getAttribute('data-delimiter') || ',';
            const startTime = performance.now();

            const step = (now) => {
              const progress = Math.min((now - startTime) / Math.max(duration, 400), 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(fromVal + (toVal - fromVal) * eased);
              el.textContent = delimiter
                ? current.toLocaleString('en-US').replace(/,/g, delimiter)
                : String(current);
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };
            requestAnimationFrame(step);
            counterObserver.unobserve(el);
          });
        },
        { threshold: 0.2 }
      );
      counterEls.forEach((el) => counterObserver.observe(el));
      cleanups.push(() => counterObserver.disconnect());
    }

    // 3. Animated progress bars
    const progressEls = Array.from(root.querySelectorAll('.elementor-progress-bar'));
    if (progressEls.length > 0) {
      progressEls.forEach((el) => {
        el.style.width = '0%';
      });
      const progressObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const max = el.getAttribute('data-max') || '100';
            requestAnimationFrame(() => {
              el.style.width = `${max}%`;
            });
            progressObserver.unobserve(el);
          });
        },
        { threshold: 0.2 }
      );
      progressEls.forEach((el) => progressObserver.observe(el));
      cleanups.push(() => progressObserver.disconnect());
    }

    // 4. Nested Carousels (Swiper)
    const carouselWidgets = Array.from(
      root.querySelectorAll('.elementor-widget-n-carousel')
    );
    const swipers = [];
    carouselWidgets.forEach((widget) => {
      const swiperEl = widget.querySelector('.e-n-carousel.swiper');
      if (!swiperEl) return;

      const settings = parseDataSettings(widget);
      const desktopSlides = parseInt(settings.slides_to_show || '3', 10);
      const tabletSlides = parseInt(settings.slides_to_show_tablet || '2', 10);
      const mobileSlides = parseInt(settings.slides_to_show_mobile || '1', 10);
      const spaceDesktop = Number(settings.image_spacing_custom?.size ?? 20);
      const speed = Number(settings.speed || 500);
      const autoplaySpeed = Number(settings.autoplay_speed || 5000);
      const prevEl = widget.querySelector('.elementor-swiper-button-prev');
      const nextEl = widget.querySelector('.elementor-swiper-button-next');
      const paginationEl = widget.querySelector('.swiper-pagination');

      const slideCount = swiperEl.querySelectorAll('.swiper-slide').length;
      const canLoop = settings.infinite === 'yes' && slideCount > desktopSlides;

      const instance = new Swiper(swiperEl, {
        modules: [Autoplay, Navigation, Pagination],
        observer: true,
        observeParents: true,
        loop: canLoop,
        rewind: !canLoop && settings.infinite === 'yes',
        speed,
        slidesPerView: mobileSlides,
        spaceBetween: 16,
        breakpoints: {
          768: {
            slidesPerView: tabletSlides,
            spaceBetween: spaceDesktop,
          },
          1025: {
            slidesPerView: desktopSlides,
            spaceBetween: spaceDesktop,
          },
        },
        autoplay:
          settings.autoplay === 'yes'
            ? {
                delay: autoplaySpeed,
                disableOnInteraction: false,
                pauseOnMouseEnter: settings.pause_on_hover === 'yes',
              }
            : false,
        navigation:
          prevEl && nextEl
            ? {
                prevEl,
                nextEl,
              }
            : false,
        pagination: paginationEl
          ? {
              el: paginationEl,
              clickable: true,
            }
          : false,
      });
      swipers.push(instance);
    });
    cleanups.push(() => {
      swipers.forEach((sw) => sw.destroy(true, true));
    });

    // 5. Interactive Elementor Forms
    const forms = Array.from(root.querySelectorAll('form.elementor-form'));
    forms.forEach((form) => {
      const onSubmit = async (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const existingMsg = form.querySelector('.elementor-message');
        if (existingMsg) existingMsg.remove();

        const submitBtn = form.querySelector('button[type="submit"]');
        const submitTextEl = submitBtn?.querySelector('.elementor-button-text');
        const originalBtnText = submitTextEl?.textContent || '';
        if (submitBtn) submitBtn.disabled = true;
        if (submitTextEl) submitTextEl.textContent = 'Sending...';

        const formData = new FormData(form);
        const payload = {
          ...Object.fromEntries(formData.entries()),
          page_url: window.location.href,
        };
        const endpoint = import.meta.env.VITE_FORM_ENDPOINT || '/api/contact';

        const msgEl = document.createElement('div');
        msgEl.setAttribute('role', 'status');

        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.ok === false) {
            throw new Error(data.error || 'Submission failed');
          }
          msgEl.className = 'elementor-message elementor-message-success';
          msgEl.textContent =
            'Thank you! Your message has been sent successfully. We will contact you shortly, or you can call us 24/7 at (832) 427-1674.';
          form.reset();
        } catch (err) {
          msgEl.className = 'elementor-message elementor-message-danger';
          msgEl.textContent =
            err?.message && err.message !== 'Submission failed'
              ? err.message
              : 'Something went wrong while sending your message. Please call us directly at (832) 427-1674 or email Iknowaplumber_inc2021@outlook.com.';
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitTextEl) submitTextEl.textContent = originalBtnText;
          form.appendChild(msgEl);
        }
      };

      form.addEventListener('submit', onSubmit);
      cleanups.push(() => form.removeEventListener('submit', onSubmit));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pageId]);

  return (
    <main id="content" className="site-main">
      <div
        ref={containerRef}
        data-elementor-type="wp-page"
        data-elementor-id={String(pageId)}
        className={`elementor elementor-${pageId}`}
      >
        {children}
      </div>
    </main>
  );
}

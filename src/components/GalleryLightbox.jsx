import { useEffect, useRef, useState } from 'react';

export default function GalleryLightbox({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveIndex(null);
    };
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    let cleanupBackdrop = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupBackdrop();
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="elementor-gallery__container e-gallery-grid-react">
        {items.map((item, idx) => (
          <button
            key={item.full}
            type="button"
            className="e-gallery-item elementor-gallery-item elementor-animated-content"
            aria-label={`View project photo ${idx + 1} of ${items.length}`}
            onClick={() => setActiveIndex(idx)}
          >
            <div
              className="e-gallery-image elementor-gallery-item__image"
              style={{ backgroundImage: `url("${item.thumb}")` }}
              role="img"
              aria-label={item.title || `Work photo ${idx + 1}`}
            />
            <div className="elementor-gallery-item__overlay" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox-dialog"
        aria-label="Project Photo Lightbox"
        {...{ closedby: 'any' }}
      >
        {currentItem && (
          <div className="gallery-lightbox-inner">
            <div className="gallery-lightbox-bar">
              <span>
                {activeIndex + 1} / {items.length}
              </span>
              <div className="gallery-lightbox-nav">
                <button
                  type="button"
                  className="gallery-lightbox-btn"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                >
                  &#8249;
                </button>
                <button
                  type="button"
                  className="gallery-lightbox-btn"
                  aria-label="Next image"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                >
                  &#8250;
                </button>
                <button
                  type="button"
                  className="gallery-lightbox-btn"
                  aria-label="Close lightbox"
                  autoFocus
                  onClick={() => dialogRef.current?.close()}
                >
                  &times;
                </button>
              </div>
            </div>
            <img
              className="gallery-lightbox-img"
              src={currentItem.full}
              alt={currentItem.title || 'Project image'}
            />
          </div>
        )}
      </dialog>
    </>
  );
}

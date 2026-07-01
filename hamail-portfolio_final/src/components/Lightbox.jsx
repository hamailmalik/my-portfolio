import { useEffect } from "react";
import { FiX } from "react-icons/fi";

/**
 * Full-screen image lightbox. Pass `image` (imported asset / url) and
 * `title`, and `onClose` to control visibility from the parent.
 * Renders nothing when `image` is falsy.
 */
export default function Lightbox({ image, title, onClose }) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <button className="lightbox__close" onClick={onClose} aria-label="Close preview">
        <FiX size={20} />
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={image} alt={title} className="lightbox__img" />
        {title && <figcaption className="lightbox__caption mono">{title}</figcaption>}
      </figure>
    </div>
  );
}

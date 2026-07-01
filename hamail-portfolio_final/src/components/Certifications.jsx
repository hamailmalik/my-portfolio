import { useState } from "react";
import { FiAward, FiExternalLink, FiZoomIn, FiFileText } from "react-icons/fi";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import { certifications } from "../data/portfolioData";
import { certificateImages } from "../data/certificateImages";

export default function Certifications() {
  const [active, setActive] = useState(null); // { image, title } | null

  const openImage = (cert) => {
    const image = certificateImages[cert.imageKey];
    if (image) setActive({ image, title: cert.title });
  };

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">certs --verify</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-desc">
            Structured learning across cybersecurity, AI, and digital skills. Click any
            certificate with an image icon to view it full-size.
          </p>
        </Reveal>

        <div className="certs__grid">
          {certifications.map((cert, i) => {
            const hasImage = Boolean(certificateImages[cert.imageKey]);
            return (
              <Reveal
                key={cert.id}
                delay={(i % 3) * 60}
                className={`cert-card card ${cert.featured ? "cert-card--featured" : ""}`}
              >
                <button
                  className="cert-card__thumb-btn"
                  onClick={() => hasImage && openImage(cert)}
                  disabled={!hasImage}
                  aria-label={hasImage ? `View ${cert.title} certificate` : undefined}
                >
                  <div className="cert-card__top">
                    <span className="cert-card__icon">
                      <FiAward size={18} />
                    </span>
                    <span className="cert-card__badge mono">{cert.badge}</span>
                  </div>

                  {hasImage && (
                    <div className="cert-card__thumb">
                      <img src={certificateImages[cert.imageKey]} alt={`${cert.title} certificate`} />
                      <span className="cert-card__zoom">
                        <FiZoomIn size={22} />
                      </span>
                    </div>
                  )}
                </button>

                <div className="cert-card__body">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>
                  <p className="cert-card__date mono">{cert.date}</p>
                  <p className="cert-card__detail">{cert.detail}</p>

                  <div className="cert-card__footer">
                    {hasImage && (
                      <button className="cert-card__action mono" onClick={() => openImage(cert)}>
                        <FiFileText size={13} /> view_certificate
                      </button>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-card__action mono"
                      >
                        verify <FiExternalLink size={12} />
                      </a>
                    )}
                    {!hasImage && !cert.verifyUrl && (
                      <span className="cert-card__action cert-card__action--static mono">
                        certificate_on_file
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Lightbox image={active?.image} title={active?.title} onClose={() => setActive(null)} />
    </section>
  );
}

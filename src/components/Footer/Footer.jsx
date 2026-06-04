import './Footer.css';

export default function Footer() {
  return (
    <div className="bv-footer bv-fade-section">
      <div className="bv-container bv-footer-inner">
        <div className="bv-footer-copy">
          © 2026 · [GEO_DEV] · начинающий фронтенд · построено с упорством
        </div>
        <div className="bv-footer-right">
          <div className="bv-footer-soc">
            <i className="ti ti-brand-github"></i>
          </div>
          <div className="bv-footer-soc">
            <i className="ti ti-brand-linkedin"></i>
          </div>
          <div className="bv-footer-soc">
            <i className="ti ti-brand-telegram"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
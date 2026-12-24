import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BaskomMark from './BaskomMark';
import { SITE, appPagePath } from '../seo/siteMeta';

// Each app's legal pages, grouped so the footer reads as a list, not a wall of links.
const POLICIES = [
  { app: 'QRSTU', page: 'qrstu', privacy: '/privacy-policy' },
  { app: 'PembacaKUE', page: 'pembacakue', privacy: '/privacy-policy-pembacakue', tos: '/tos-pembacakue' },
  { app: 'Yasin Tahlil NU', privacy: '/privacy-policy-yasintahlil', tos: '/tos-yasintahlil' },
  // Bensy is hidden for now; its pages stay reachable by direct URL.
  // { app: 'Bensy', privacy: '/privacy-policy-bensy', tos: '/tos-bensy' },
  { app: 'Quran Discovery', privacy: '/privacy-policy-qurandiscovery' },
  { app: 'Hadith Discovery', privacy: '/privacy-policy-hadithdiscovery' },
  { app: 'Copro', privacy: '/privacy-policy-copro', help: '/help-copro' },
  { app: 'Rak Rame', privacy: '/privacy-policy-rakrame' },
  { app: 'Padifall', privacy: '/privacy-policy-padifall', tos: '/tos-padifall' },
];

function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-mark">
            <BaskomMark size={28} />
            <span>Baskom<span>Labs</span></span>
          </Link>
          <p className="footer-tagline">{t('home.hero_tagline')}</p>
          <div className="footer-signature">{t('footer.signature')}</div>
          <div className="footer-brand-links">
            <a href="mailto:baskomdevs@gmail.com" className="footer-email">baskomdevs@gmail.com</a>
            <span className="footer-sep" aria-hidden="true">·</span>
            <a
              href="https://github.com/muhakmal"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-github"
            >
              {t('footer.github_author')}
            </a>
            <span className="footer-sep" aria-hidden="true">·</span>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-github">
              {t('footer.instagram')}
            </a>
            <span className="footer-sep" aria-hidden="true">·</span>
            <Link to="/open-source" className="footer-link">
              {t('navbar.opensource')}
            </Link>
          </div>
        </div>

        <div className="footer-policies">
          <div className="footer-heading">{t('footer.legal')}</div>
          <ul>
            {POLICIES.map((p) => (
              <li key={p.app}>
                {p.page ? (
                  <Link to={`${appPagePath(p.page, i18n.language === 'en' ? 'en' : 'id')}/`} className="footer-app">{p.app}</Link>
                ) : (
                  <span className="footer-app">{p.app}</span>
                )}
                <span className="footer-app-links">
                  <Link to={p.privacy} className="footer-link">{t('footer.privacy')}</Link>
                  {p.help && (
                    <>
                      <span className="footer-sep" aria-hidden="true">·</span>
                      <Link to={p.help} className="footer-link">{t('footer.help')}</Link>
                    </>
                  )}
                  {p.tos && (
                    <>
                      <span className="footer-sep" aria-hidden="true">·</span>
                      <Link to={p.tos} className="footer-link">{t('footer.tos')}</Link>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-line">{t('footer.copyright')}</div>
    </footer>
  );
}

export default Footer;

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { api, assetUrl, stripHtml } from '../services/api';
import ServiceBookingModal from './ServiceBookingModal';

/** Auto-advancing hero banner slider — matches live edgwarecycles.co.uk */
function HeroSlider({ banners }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!banners || banners.length === 0) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 2000); // changes every 2 seconds
    return () => clearInterval(timerRef.current);
  }, [banners]);

  if (!banners || banners.length === 0) {
    return (
      <div className="ec-hero-slider" style={{ height: 308, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: '#888', fontSize: 14 }}>Loading banners…</span>
      </div>
    );
  }

  const banner = banners[current];
  const imgSrc = banner.image ? assetUrl(banner.image) : null;

  return (
    <div className="ec-hero-slider" style={{ height: 308, position: 'relative', overflow: 'hidden' }}>
      {imgSrc && (
        <img
          key={current}
          src={imgSrc}
          alt={banner.title || 'Banner'}
          style={{ width: '100%', height: 308, objectFit: 'cover', display: 'block' }}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      )}
      {/* Dot indicators */}
      <div className="ec-hero-dots">
        {banners.map((_, i) => (
          <span
            key={i}
            onClick={() => setCurrent(i)}
            className={`ec-hero-dot ${i === current ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

/** Store hours card — exact 5-part slice from live camdencycles.co.uk */
function StoreHoursCard({ style }) {
  return (
    <div style={{ width: '100%', lineHeight: 0, marginBottom: 10, ...style }}>
      <img
        src="/styleImages/timing_part_1.png"
        alt="Camden Cycles – 241 Eversholt Street, London NW1 1BA"
        style={{ width: '100%', display: 'block' }}
      />
      <a href="https://goo.gl/maps/zzNZ47NrHho" target="_blank" rel="noreferrer" title="Find Us" style={{ display: 'block' }}>
        <img
          src="/styleImages/timing_part_2.png"
          alt="Find Us on Google Maps"
          style={{ width: '100%', display: 'block' }}
        />
      </a>
      <a href="tel:02073887899" title="Call Us" style={{ display: 'block' }}>
        <img
          src="/styleImages/timing_part_3.png"
          alt="020 7388 7899"
          style={{ width: '100%', display: 'block' }}
        />
      </a>
      <a href="mailto:info@camdencycles.co.uk" title="Contact Us" style={{ display: 'block' }}>
        <img
          src="/styleImages/timing_part_4.png"
          alt="info@camdencycles.co.uk"
          style={{ width: '100%', display: 'block' }}
        />
      </a>
      <Link to="/contact" style={{ display: 'block' }}>
        <img
          src="/styleImages/timing_part_5.png"
          alt="Opening Hours"
          style={{ width: '100%', display: 'block' }}
        />
      </Link>
    </div>
  );
}

function SidebarCategoryItems({ categories, expandedIds, onToggle }) {
  return categories.map((cat) => (
    <li key={cat._id}>
      <div className="ec-sidebar-category-row">
        <Link to={`/category/${cat.legacyCatId || cat.slug}`}>
          {cat.name}
        </Link>
        {cat.children?.length > 0 && (
          <button
            type="button"
            className="ec-sidebar-submenu-toggle"
            aria-label={`${expandedIds[cat._id] ? 'Hide' : 'Show'} ${cat.name} subcategories`}
            aria-expanded={Boolean(expandedIds[cat._id])}
            onClick={() => onToggle(cat._id)}
          >
            {expandedIds[cat._id] ? '−' : '+'}
          </button>
        )}
      </div>
      {cat.children?.length > 0 && (
        <ul className={`ec-sidebar-submenu ${expandedIds[cat._id] ? 'expanded' : ''}`}>
          <SidebarCategoryItems categories={cat.children} expandedIds={expandedIds} onToggle={onToggle} />
        </ul>
      )}
    </li>
  ));
}

export default function Layout({ children }) {
  const { homeData, cartCount, cartTotal, user, logoutUser, setServiceModalOpen, storeError } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCategoryIds, setExpandedCategoryIds] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    setNewsletterMsg('');
    try {
      const res = await api.post('/store/newsletter', { email: newsletterEmail });
      if (res.data?.success) {
        setNewsletterMsg('Subscribed!');
        setNewsletterEmail('');
      }
    } catch (err) {
      setNewsletterMsg(err.response?.data?.message || 'Invalid email');
    }
  };

  const sidebarCategories = homeData?.sidebarCategories || [];
  const topSellers = homeData?.topSellers || [];
  const banners = homeData?.banners || [];
  const isHome = location.pathname === '/';
  const isAdmin = location.pathname.startsWith('/admin');
  const toggleCategory = (categoryId) => {
    setExpandedCategoryIds((current) => ({ ...current, [categoryId]: !current[categoryId] }));
  };
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <div className={`ec-container ${isAdmin ? 'ec-admin-site' : ''}`}>
        {/* Header */}
        <header className="ec-header">
          <div className="ec-logo">
            <Link to="/">
              <img
                src="/styleImages/logo.png"
                alt="Camden Cycles"
                onError={(e) => { e.currentTarget.src = '/styleImages/adminlogo.png'; }}
              />
            </Link>
          </div>

          <div className="ec-header-right">
            <div className="ec-signin">
              {user ? (
                <>
                  <span>Welcome, <strong>{user.firstName}</strong></span>
                  <span>|</span>
                  <Link to="/account">My Account</Link>
                  {user.role === 'admin' && (
                    <>
                      <span>|</span>
                      <Link to="/admin" style={{ color: '#7f4022', fontWeight: 'bold' }}>Admin Panel</Link>
                    </>
                  )}
                  <span>|</span>
                  <button onClick={logoutUser}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <span>|</span>
                  <Link to="/register">Register</Link>
                  <span>|</span>
                  <Link to="/page/delivery-information">Delivery Information</Link>
                  <span>|</span>
                  <Link to="/page/help">Help</Link>
                </>
              )}
            </div>

            <div className="ec-cart-widget">
              <span><b>{cartCount}</b> Items @ £{cartTotal.toFixed(2)}</span>
              <span>|</span>
              <Link to="/cart">View My Bag</Link>
            </div>
          </div>
        </header>

        {/* Navigation Bar */}
        <button
          className="ec-mobile-nav-toggle"
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          ☰ MENU
        </button>
        <nav className={`ec-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link onClick={closeMobileMenu} to="/" className={location.pathname === '/' ? 'active' : ''}>HOME</Link>
          <Link onClick={closeMobileMenu} to="/page/about-us">ABOUT US</Link>
          <Link onClick={closeMobileMenu} to="/page/used-bicycles">USED BICYCLES</Link>
          <Link onClick={closeMobileMenu} to="/page/repair-services">REPAIR / SERVICES</Link>
          <Link onClick={closeMobileMenu} to="/page/cash-for-bikes">CASH FOR BIKES</Link>
          <Link onClick={closeMobileMenu} to="/page/cycle-scheme">CYCLE SCHEME</Link>
          <a href="https://blog.camdencycles.co.uk/" target="_blank" rel="noreferrer">BLOG</a>
          <Link onClick={closeMobileMenu} to="/contact">CONTACT US</Link>
        </nav>

        {/* Homepage hero row — 5-part store-hours card on LEFT, banner slider on RIGHT (exact Camden PHP match) */}
        {isHome && (
          <div className="ec-hero-row">
            <div className="ec-hero-hours">
              <StoreHoursCard style={{ marginBottom: 0 }} />
            </div>
            <div className="ec-hero-slider-wrap">
              <HeroSlider banners={banners} />
            </div>
          </div>
        )}

        {/* On the homepage the search bar follows the hero, as on the original site. */}
        <form className="ec-search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            className="ec-search-input"
            placeholder=""
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="ec-search-btn">SEARCH</button>
        </form>

        {/* Two-Column Content */}
        <div className="ec-center-wrapper">
          <aside className="ec-left-panel">
            {/* Store hours card: in sidebar on NON-home pages only (homepage shows it in hero row) */}
            {!isHome && <StoreHoursCard />}

            {/* Products Offered */}
            <div className="ec-ports-header">
              <h2>Products Offered</h2>
            </div>
            <div className="ec-sidebar-menu">
              <ul>
                <SidebarCategoryItems
                  categories={sidebarCategories}
                  expandedIds={expandedCategoryIds}
                  onToggle={toggleCategory}
                />
                <li>
                  <div className="ec-sidebar-category-row">
                    <Link to="/search?q=gift+voucher"><strong>Gift Certificates</strong></Link>
                  </div>
                </li>
              </ul>
            </div>

            {/* Left Sidebar Promotional Banners (matching live camdencycles.co.uk order) */}
            <div className="ec-sidebar-banners" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
              <a href="https://wa.me/447825278699" target="_blank" rel="noreferrer">
                <img src="/styleImages/sidebar_banner_2.jpg" alt="Book Service WhatsApp +44 7825 278699" style={{ width: '100%', display: 'block' }} />
              </a>
              <Link to="/page/repair-services">
                <img src="/styleImages/sidebar_banner_1.jpg" alt="Standard, General & Full Bike Service" style={{ width: '100%', display: 'block' }} />
              </Link>
              <Link to="/category/44">
                <img src="/styleImages/sidebar_banner_3.jpeg" alt="Black Friday 15% Off" style={{ width: '100%', display: 'block' }} />
              </Link>
            </div>

            {/* Top Sellers */}
            <div className="ec-topsellers">
              <h2>Top Sellers</h2>
              {topSellers.map((prod) => (
                <div key={prod._id} className="ec-topseller-item">
                  <h4>
                    <Link to={`/product/${prod.legacyProductId || prod._id}`}>
                      {prod.name.length > 20 ? prod.name.slice(0, 18) : prod.name}
                    </Link>
                  </h4>
                  <div className="ec-topseller-row">
                    <Link to={`/product/${prod.legacyProductId || prod._id}`}>
                      <img
                        src={assetUrl(prod.image)}
                        alt={prod.name}
                        onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
                      />
                    </Link>
                    <p>{stripHtml(prod.description).slice(0, 62)}...</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <main className={`ec-right-panel ${isAdmin ? 'ec-admin-panel' : ''}`}>
            {storeError && !isAdmin && <p className="ec-admin-notice error" role="alert">{storeError}</p>}
            {children}
          </main>
        </div>

        {/* Footer matching live camdencycles.co.uk */}
        <footer className="ec-footer" style={{ marginTop: 10 }}>
          <div className="ec-footer-top">
            <div className="ec-social-links">
              <a href="http://www.x.com/camden_cycles" target="_blank" rel="noreferrer">
                <img src="/styleImages/X Icon png.png" alt="X" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
              <a href="https://www.facebook.com/camdencycles" target="_blank" rel="noreferrer">
                <img src="/styleImages/Facebook Icon PNG.png" alt="Facebook" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
              <a href="https://www.tiktok.com/@camdencycles" target="_blank" rel="noreferrer">
                <img src="/styleImages/TIK TOK icon png.png" alt="TikTok" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
              <a href="http://www.youtube.com/@camdencycles" target="_blank" rel="noreferrer">
                <img src="/styleImages/Youtube Icon Png.png" alt="YouTube" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
              <a href="https://www.instagram.com/camdencyclesuk/" target="_blank" rel="noreferrer">
                <img src="/styleImages/Instagram Icon png.png" alt="Instagram" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
              <a href="https://www.threads.net/@camdencyclesuk" target="_blank" rel="noreferrer">
                <img src="/styleImages/Threads Icon png.png" alt="Threads" style={{ width: 34, height: 34, borderRadius: '50%' }} />
              </a>
            </div>

            <form className="ec-newsletter-box" onSubmit={handleNewsletter}>
              <strong style={{ fontSize: 12 }}>SIGN UP FOR EMAIL</strong>
              <input
                type="email"
                placeholder="Enter Email Address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit">Submit &gt;</button>
              {newsletterMsg && <span style={{ color: '#ffd54f', fontSize: 12 }}>{newsletterMsg}</span>}
            </form>
          </div>

          <div className="ec-footer-bottom">
            <div className="ec-footer-links">
              <Link to="/search?q=gift+voucher">Gift Voucher</Link> |
              <Link to="/contact">Contact Us</Link> |
              <Link to="/page/cycle-hire">Cycle Hire</Link> |
              <Link to="/page/terms-of-use">Terms Of Use</Link> |
              <Link to="/page/privacy-and-security">Privacy &amp; Security</Link> |
              <Link to="/page/about-us">About Us</Link> |
              <Link to="/page/return-policy">Return Policy</Link> |
              <Link to="/page/jobs">Jobs</Link> |
              <Link to="/category/used-bikes">Used Bicycles</Link> |
              <Link to="/page/cash-for-bikes">Cash For Bikes</Link> |
              <Link to="/page/repair-services">Repair / Services</Link> |
              <Link to="/page/cycle-scheme">Cycle Scheme</Link> |
              <Link to="/page/delivery-information">Delivery Information</Link> |
              <Link to="/page/help">Help</Link> |
              <Link to="/page/news-and-articals">News &amp; Articals</Link> |
              <Link to="/page/videos">Videos</Link> |
              <Link to="/page/customer-review">Customer Review</Link> |
              <Link to="/page/bike-sizing-guide">Bike Sizing Guide</Link> |
              <Link to="/page/cycle-security-pledge">Cycle Security Pledge</Link> |
              <a href={`${api.defaults.baseURL.replace(/\/api$/, '')}/sitemap.xml`}>Sitemap</a> |
              <Link to="/admin">Admin</Link>
            </div>
            <div className="ec-footer-meta">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                <img src="/styleImages/paypal.png" alt="Visa Mastercard PayPal" style={{ height: 24 }} />
                <span>Copyright © 2026 Camden Cycles.</span>
              </div>
              <a href="http://www.cyclescheme.co.uk" target="_blank" rel="noreferrer">
                <img src="/styleImages/cycscheme.jpg" alt="cyclescheme.co.uk" style={{ height: 42 }} />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Overlays matching live site (hidden on admin dashboard) */}
      { !isAdmin && (
        <>
          <div className="ec-float-service" onClick={() => setServiceModalOpen(true)}>
            Book A Service
          </div>
          <a
            href="https://wa.me/447825278699"
            target="_blank"
            rel="noreferrer"
            className="ec-float-whatsapp"
          >
            +44 7825 278699
          </a>
          <div
            className="ec-float-online"
            onClick={() => navigate('/contact')}
            style={{
              position: 'fixed', right: 16, bottom: 0, background: '#f5c700', color: '#000',
              fontWeight: 'bold', padding: '8px 24px', borderRadius: '6px 6px 0 0',
              boxShadow: '0 -2px 8px rgba(0,0,0,0.2)', cursor: 'pointer', zIndex: 900, fontSize: 13
            }}
          >
            ONLINE — Contact / Chat
          </div>
        </>
      )}

      <ServiceBookingModal />
    </>
  );
}

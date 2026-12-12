const mark = `<span class="brand-cursor" aria-hidden="true"><i></i></span>`;
const portalUrl = "https://portal.warhollow.com";
const GOOGLE_ADS_ID = "AW-18594668787";
const GOOGLE_ADS_CONVERSION = "AW-18594668787/9BVoCOP4wcodEPPB0KJF";

function loadGoogleAdsTag() {
  if (window.__warhollowGoogleAdsLoaded || !["warhollow.com", "www.warhollow.com", "localhost", "127.0.0.1"].includes(window.location.hostname)) return;
  window.__warhollowGoogleAdsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ADS_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  document.head.appendChild(script);
}

loadGoogleAdsTag();

const reportedConversionLinks = new WeakSet();

function gtagReportConversion(url) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_CONVERSION,
    event_callback: () => {},
  });
}

function wireOutboundConversionLinks() {
  document.querySelectorAll("a[data-ads-conversion]").forEach((link) => {
    if (reportedConversionLinks.has(link)) return;
    reportedConversionLinks.add(link);
    link.addEventListener("click", () => {
      gtagReportConversion(link.href);
    }, { once: true });
  });
}

function header() {
  return `<header class="site-header">
    <div class="shell nav-wrap">
      <a class="brand" href="/" aria-label="Warhollow home">${mark}<span>Warhollow</span></a>
      <nav class="desktop-nav" aria-label="Primary navigation"><a href="/#headquarters">Headquarters</a><a href="/#how-it-works">How It Works</a><a href="/#headquarters">Pricing</a></nav>
      <div class="nav-actions"><a class="signin" href="${portalUrl}">Sign In</a><a class="button primary small" href="${portalUrl}" data-ads-conversion>Launch Headquarters</a></div>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-navigation"><span></span></button>
    </div>
    <nav class="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation"><a href="/#headquarters">Headquarters</a><a href="/#how-it-works">How It Works</a><a href="/#headquarters">Pricing</a><a href="${portalUrl}">Sign In</a><a class="button primary" href="${portalUrl}" data-ads-conversion>Launch Headquarters</a></nav>
  </header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="shell footer-inner">
    <div class="footer-brand"><a class="brand" href="/">${mark}<span>Warhollow</span></a><p>Your AI Headquarters.<br>AI infrastructure, simplified.</p></div>
    <nav class="footer-links" aria-label="Footer navigation"><a href="/#headquarters">Headquarters</a><a href="/#how-it-works">How It Works</a><a href="${portalUrl}">Customer Portal</a><a href="mailto:wh@thewarhollow.com">Contact</a><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms of Service</a></nav>
    <div class="copyright">© 2026 Warhollow LLC · U.S.-based · Globally accessible</div>
  </div></footer>`;
}

document.querySelectorAll("[data-site-header]").forEach((node) => { node.innerHTML = header(); });
document.querySelectorAll("[data-site-footer]").forEach((node) => { node.innerHTML = footer(); });
wireOutboundConversionLinks();

const siteHeader = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
if (siteHeader) {
  const setHeader = () => siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  setHeader();
  window.addEventListener("scroll", setHeader, { passive: true });
}
if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

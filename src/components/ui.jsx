import { site } from "../content.js";
import { Link } from "react-router";
import { Fragment } from "react";

// Dots
export function Dots() {
    return (
        <span className="dots">
            <span />
            <span />
            <span />
            <span />
            <span />
        </span>
    );
};

// Footer
export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span className="footer__right">
        Hosted on AWS S3 + CloudFront, deployed with GitHub Actions
        <Dots />
      </span>
    </footer>
  );
}

// SVG Icons
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Icon = {
  back: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  ),
  sun: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
  soundOn: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  ),
  soundOff: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="m22 9-6 6" />
      <path d="m16 9 6 6" />
    </svg>
  ),
  play: (s = 13) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
    </svg>
  ),
  close: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={2.4}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  gamepad: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...stroke} strokeWidth={s > 40 ? 1.6 : 2}>
      <rect x="2" y="6" width="20" height="12" rx="4" />
      <path d="M7 10v4M5 12h4" />
      <circle cx="16" cy="11" r="1" />
      <circle cx="18" cy="13" r="1" />
    </svg>
  ),
  github: (s = 15) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.1 10.1 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  ),
};

export function Btn ({ to, href, newTab, className = "", children }) {
  if (to) {
    return <Link to={to} className={`btn ${className}`}>{children}</Link>;
  }
  return (<a 
    href={href} 
    className={`btn ${className}`}
    {...(newTab ? {target: "_blank", rel: "noopener noreferrer"} : {})}>
      {children}
      </a>
    );
}

export function TopBar({ crumb }) {
  return(
    <nav className="topbar" aria-label="Site">
      <div className="topbar__left">
        <Btn to="/">{Icon.back()}Hub</Btn>
        <span className="crumb">
          TBD / <span>{crumb}</span> 
        </span>
      </div>
    </nav>
  );
}

export function Flow({ steps }) {
    return(
        <div className="flow">
            {steps.map((s, i) => (
              <Fragment key={s.label}>
                {i > 0 && <span className="flow__arrow" aria-hidden="true">→</span>}

                <div className="flow__step">
                    <b>{s.label}</b>
                    <span>{s.detail}</span>
                </div>
              </Fragment>
            ))}
        </div>
    )
}
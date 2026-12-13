import { site } from "../content.js";
import { Link } from "react-router";
import { Icon } from "./icons.jsx";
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
			<nav className="footer__links" aria-label="Footer">
				<Link to="/">Home</Link>
				<Link to="/lab">Lab</Link>
				<Link to="/about">About</Link>
			</nav>
		</footer>
	);
}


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
        <span className="topbar__title">{site.name}</span>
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
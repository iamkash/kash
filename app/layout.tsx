import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "./profile";
import { SiteNavigation } from "./components/site-navigation";
import "./portfolio.css";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a href="#main" className="skip">Skip to content</a>
        <header className="site-header">
          <div className="frame header-inner">
            <Link className="wordmark" href="/" aria-label="Kashif Mohammed home">Kashif Mohammed<span aria-hidden="true">.</span></Link>
            <SiteNavigation />
          </div>
          <div className="page-progress" aria-hidden="true" />
        </header>
        {children}
        <footer className="footer" id="contact">
          <div className="frame">
            <p className="kicker">Contact</p>
            <h2>Get in touch.</h2>
            <div className="footer-links">
              <a className="action" href="mailto:kashif.i.mohammed@gmail.com">Email Kash <span aria-hidden="true">↗</span></a>
              <a className="inline-link" href="https://www.linkedin.com/in/iamkash">LinkedIn <span aria-hidden="true">↗</span></a>
              <a className="inline-link" href="https://calendly.com/iamkash">Schedule a meeting <span aria-hidden="true">↗</span></a>
              <a className="inline-link" href="tel:+14056266214">Call Kash <span aria-hidden="true">↗</span></a>
            </div>
            <div className="footer-end"><span>Kashif Mohammed</span><a href="#top">Back to top ↑</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}

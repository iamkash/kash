"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const destinations = [
  { label: "Business results", path: "/#accompl", section: "accompl" },
  { label: "Biography", path: "/biography/", section: "biography" },
  { label: "Perspectives", path: "/#insights", section: "insights" },
  { label: "Contact", path: "/#contact", section: "contact" }
] as const;

const homepageSections = ["accompl", "insights", "contact"];

export function SiteNavigation() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = homepageSections.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const header = document.querySelector(".site-header");
    let frame = 0;

    function measure() {
      frame = 0;
      const threshold = (header?.getBoundingClientRect().height ?? 0) + 48;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= threshold).pop();
      setActiveSection(atBottom ? "contact" : current?.id ?? "");
    }

    function queueMeasurement() {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", queueMeasurement, { passive: true });
    window.addEventListener("resize", queueMeasurement);
    window.addEventListener("hashchange", queueMeasurement);
    return () => {
      window.removeEventListener("scroll", queueMeasurement);
      window.removeEventListener("resize", queueMeasurement);
      window.removeEventListener("hashchange", queueMeasurement);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {destinations.map(({ label, path, section }) => {
        const current = pathname === "/"
          ? activeSection === section ? "location" : undefined
          : section === "biography" && pathname.startsWith("/biography") ? "page" : undefined;
        const NavigationLink = pathname === "/" && path.startsWith("/#") ? "a" : Link;
        return (
          <NavigationLink key={path} href={path} aria-current={current} className={section === "contact" ? "nav-contact" : undefined}>
            {label}
            {section === "contact" && <span aria-hidden="true">↗</span>}
          </NavigationLink>
        );
      })}
    </nav>
  );
}

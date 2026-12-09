"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Header({ locale, data }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const otherLocale = locale === "fa" ? "en" : "fa";

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark");
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  }

  const links = [
    ["projects", data.nav.projects],
    ["about", data.nav.about],
    ["skills", data.nav.skills],
    ["direction", data.nav.direction],
    ["contact", data.nav.contact]
  ];

  return (
    <header className="siteHeader">
      <div className="headerInner">
        <Link href={`/${locale}`} aria-label={data.meta.title}>
          <Logo />
        </Link>

        <nav className={open ? "mainNav open" : "mainNav"}>
          {links.map(([id, label]) => (
            <Link
              href={`/${locale}#${id}`}
              key={id}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="headerTools">
          <button
            className="themeButton"
            type="button"
            onClick={toggleTheme}
            aria-label={data.nav.theme}
          >
            <span />
          </button>

          <Link className="languageButton" href={`/${otherLocale}`}>
            {data.nav.language}
          </Link>

          <button
            className="menuButton"
            type="button"
            aria-label={data.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}

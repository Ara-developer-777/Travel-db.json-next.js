'use client'
import { useState } from "react";
import Link from "next/link";

export default function MobileMenu({ navbar }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        className={`sidebar-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <button
          type="button"
          className="sidebar-close"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
        <nav className="sidebar-nav">
          {navbar.map((elem) => (
            <Link href={elem.route} key={elem.id} onClick={() => setOpen(false)}>
              {elem.title}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}

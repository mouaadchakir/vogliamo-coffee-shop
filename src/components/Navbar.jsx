import React, { useState } from 'react';

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#menu', label: 'Menu' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#contact', label: 'Contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-espresso/90 via-espresso/80 to-transparent text-cream-50 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <a href="#accueil" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-cream-100 shadow-soft ring-1 ring-cream-200/70">
            <img
              src="/logo-vogliamo.svg"
              alt="Logo Vogliamo Coffee Shop"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="leading-tight">
            <p className="font-heading text-lg tracking-wide">Vogliamo</p>
            <p className="text-xs uppercase tracking-[0.2em] text-cream-200">Coffee Shop</p>
          </div>
        </a>

        <button
          className="inline-flex items-center justify-center rounded-full border border-cream-200/40 bg-espresso/40 p-2 text-cream-50 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir la navigation"
        >
          <span className="h-4 w-4 border-b border-t border-cream-50" />
        </button>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-latte"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-full bg-latte px-5 py-2 text-sm font-medium text-espresso shadow-soft transition hover:bg-cream-200"
          >
            Nous rendre visite
          </a>
        </div>
      </nav>

      {open && (
        <div className="border-t border-cream-100/20 bg-espresso/95 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-4 space-y-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cream-50/90 transition hover:text-latte"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-latte px-4 py-2 text-sm font-semibold text-espresso shadow-soft"
              onClick={() => setOpen(false)}
            >
              Réserver une table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

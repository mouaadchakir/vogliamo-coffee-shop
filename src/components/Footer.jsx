import React from 'react';

function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-espresso text-cream-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs md:flex-row md:px-6">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Vogliamo Coffee Shop. Tous droits réservés.
        </p>
        <p className="text-center text-cream-200/80 md:text-right">
          L’art du café, tout simplement.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

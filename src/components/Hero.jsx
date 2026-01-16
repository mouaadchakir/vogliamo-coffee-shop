import React from 'react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-hero-coffee bg-cover bg-center">
      <div className="absolute inset-0 bg-gradient-to-br from-espresso/80 via-espresso/70 to-coffee-700/60" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-4 pb-20 pt-28 text-cream-50 md:px-6 md:pb-24 md:pt-40">
        <div className="max-w-3xl text-center md:text-left">
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-cream-200/90">
            Café italien d’exception
          </p>
          <h1 className="mb-4 font-heading text-3xl leading-snug sm:text-4xl md:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            Vogliamo Coffee Shop – L’art du café, tout simplement
          </h1>
          <p className="mb-7 text-[13px] text-cream-100/90 md:text-sm">
            Savourez un espresso parfaitement extrait, un cappuccino velouté ou un dessert maison dans une
            atmosphère chaleureuse, inspirée des cafés italiens les plus raffinés.
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:items-stretch md:justify-start">
            <a
              href="#menu"
              className="inline-flex w-full items-center justify-center rounded-full bg-latte px-8 py-3 text-sm font-semibold text-espresso shadow-soft transition hover:bg-cream-200 sm:w-auto"
            >
              Voir le menu
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-cream-100/70 bg-transparent px-8 py-3 text-sm font-semibold text-cream-50 transition hover:bg-cream-50/10 sm:w-auto"
            >
              Nous rendre visite
            </a>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3 text-[11px] text-cream-100/85 md:justify-start md:text-xs">
            <span className="hidden uppercase tracking-[0.18em] text-cream-200/90 sm:inline">
              Suivez-nous
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/vogliamocoffeeshop/"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso/80 text-cream-50 shadow-soft transition hover:bg-latte hover:text-espresso"
                aria-label="Instagram Vogliamo Coffee Shop"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso/80 text-cream-50 shadow-soft transition hover:bg-latte hover:text-espresso"
                aria-label="Page Facebook Vogliamo Coffee Shop"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          

          <div className="mt-2 flex justify-center md:mt-0 md:justify-end">
            <div className="rounded-2xl bg-espresso/70 px-4 py-3 text-left text-[11px] text-cream-100/90 shadow-soft backdrop-blur-sm md:text-xs">
              <p className="font-semibold tracking-[0.16em] uppercase text-cream-50/90">Ouvert tous les jours</p>
              <p className="mt-1 text-cream-100/90">Lundi – Dimanche · 8h00 – 23h00</p>
              <p className="mt-1 text-cream-100/75">Au cœur de la ville, à deux pas de votre prochaine pause café.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

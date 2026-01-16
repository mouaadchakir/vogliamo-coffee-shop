import React from 'react';

function About() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 md:flex-row md:px-6">
      <div className="w-full md:w-1/2">
        <p className="text-xs uppercase tracking-[0.3em] text-coffee-500">À propos</p>
        <h2 className="mt-3 font-heading text-3xl text-espresso md:text-4xl">
          L’élégance du café italien au cœur de la ville
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-coffee-900/80 md:text-base">
          Chez <span className="font-semibold">Vogliamo Coffee Shop</span>, chaque tasse raconte une histoire.
          Nous sélectionnons des grains d’exception, torréfiés avec soin, pour révéler toute la profondeur
          et la douceur de l’espresso à l’italienne. Notre équipe de baristas passionnés prépare chaque boisson
          avec précision, dans une ambiance chaleureuse aux notes de bois, de cuir et de lumière tamisée.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-coffee-900/80 md:text-base">
          Que vous veniez pour un cappuccino matinal, un latte gourmand ou une pause dessert entre amis,
          nous avons imaginé un lieu où l’on prend le temps de savourer le moment présent.
        </p>
        <div className="mt-6 grid gap-4 text-sm md:grid-cols-2">
          <div className="rounded-2xl bg-cream-100 p-4 shadow-sm">
            <p className="font-semibold text-espresso">Ingrédients sélectionnés</p>
            <p className="mt-1 text-coffee-900/80">
              Cafés de spécialité, laits de qualité et recettes maison, sans compromis sur la fraîcheur.
            </p>
          </div>
          <div className="rounded-2xl bg-cream-100 p-4 shadow-sm">
            <p className="font-semibold text-espresso">Atmosphère chaleureuse</p>
            <p className="mt-1 text-coffee-900/80">
              Banquettes confortables, musique douce et lumière dorée pour un moment cosy à toute heure.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <div className="relative mx-auto max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[url('https://images.pexels.com/photos/302896/pexels-photo-302896.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center shadow-soft" />
          <div className="absolute -bottom-6 -left-4 rounded-3xl bg-espresso px-5 py-4 text-cream-50 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-cream-200">Depuis</p>
            <p className="text-lg font-heading leading-tight">Vogliamo Coffee Shop</p>
            <p className="text-[11px] text-cream-100">
              Petits-déjeuners gourmands, crêpes & boissons artisanales
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

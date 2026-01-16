import React from 'react';

const images = [
  'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'image1.png',
  'image2.png',
  'image3.png',
  'image4.png',
  
];

function Gallery() {
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-coffee-500">Galerie</p>
        <h2 className="mt-3 font-heading text-3xl text-espresso md:text-4xl">
          Une atmosphère chaleureuse à chaque table
        </h2>
        <p className="mt-3 text-sm text-coffee-900/80 md:text-base">
          Un aperçu de nos cafés, de notre intérieur et des moments partagés chez Vogliamo Coffee Shop.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map((src, index) => (
          <div
            key={src}
            className={`group relative overflow-hidden rounded-3xl bg-cream-200/60 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl ${
              index === 0 ? 'sm:row-span-2' : ''
            }`}
          >
            <img
              src={src}
              alt="Ambiance café Vogliamo"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;

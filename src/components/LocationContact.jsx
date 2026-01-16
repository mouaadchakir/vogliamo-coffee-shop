import React from 'react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

function LocationContact() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="mb-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-coffee-500">Localisation & contact</p>
        <h2 className="mt-3 font-heading text-3xl text-espresso md:text-4xl">
          Venez savourer un café chez Vogliamo
        </h2>
        <p className="mt-3 text-sm text-coffee-900/80 md:text-base">
          Une adresse cosy pour vos pauses café, vos rendez-vous professionnels ou vos après-midis entre amis.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-3xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-200/80">
            <h3 className="font-heading text-xl text-espresso">Nous trouver</h3>
            <p className="mt-3 text-sm text-coffee-900/80">
              Vogliamo Coffee Shop
              <br />
              Av. Mohammed V,Sala Al Jadida
              <br />
              Salé Al Jadida , Maroc
            </p>
            <p className="mt-4 text-sm text-coffee-900/80">
              <span className="font-semibold">Horaires d’ouverture :</span>
              <br />
              Lundi – Dimanche : 8h00 – 23h00
              <br />
            </p>
            <p className="mt-4 text-sm text-coffee-900/80">
              Téléphone : <span className="font-medium">+33 (0)1 23 45 67 89</span>
              <br />
              Email : <span className="font-medium">bonjour@vogliamo-coffee.fr</span>
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl bg-cream-200 shadow-soft">
            <iframe
              title="Localisation Vogliamo Coffee Shop"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13238.842769282036!2d-6.7495!3d33.9948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7418903baa65f%3A0xa2eeb293619d4ee2!2sVogliamo%20coffee%20shop!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma"
              width="100%"
              height="260"
              className="h-64 w-full border-0"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          
        </div>

        <div className="">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-coffee-900/80">Suivez-nous :</span>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/vogliamocoffeeshop/"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream-50 shadow-soft transition hover:bg-latte hover:text-espresso"
                aria-label="Instagram Vogliamo Coffee Shop"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream-50 shadow-soft transition hover:bg-latte hover:text-espresso"
                aria-label="Page Facebook Vogliamo Coffee Shop"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LocationContact;

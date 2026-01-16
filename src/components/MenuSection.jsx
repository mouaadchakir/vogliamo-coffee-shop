import React from 'react';
const categories = [
  {
    id: 'classiques-chaudes',
    title: 'Les classiques chaudes',
    subtitle: 'Boissons chaudes incontournables, servies à la façon Vogliamo.',
    items: [
      { name: 'Lait chaud', description: 'Boisson chaude douce et réconfortante.', price: '12 DH' },
      { name: 'Espresso', description: 'Café serré à l’italienne, intensité pure.', price: '12 DH' },
      { name: 'Américano', description: 'Espresso allongé pour une tasse plus légère.', price: '12 DH' },
      { name: 'Café crème', description: 'Café allongé avec une touche de crème.', price: '13 DH' },
      { name: 'Chocolat chaud', description: 'Chocolat onctueux et généreux.', price: '12 DH' },
      { name: 'Cappuccino italien', description: 'Espresso, lait velouté et mousse généreuse.', price: '14 DH' },
      { name: 'Cappuccino viennois', description: 'Cappuccino surmonté de crème fouettée.', price: '18 DH' },
      { name: 'Thé marocain', description: 'Thé à la menthe traditionnel.', price: '12 DH' },
      { name: 'Verveine au lait', description: 'Infusion de verveine adoucie au lait.', price: '12 DH' },
      { name: 'Lipton', description: 'Thé classique servi chaud.', price: '12 DH' },
    ],
  },
  {
    id: 'classiques-froides',
    title: 'Les classiques froides',
    subtitle: 'Jus frais et boissons fruitées.',
    items: [
      { name: 'Orange', description: 'Jus d’orange frais.', price: '16 DH' },
      { name: 'Pomme', description: 'Jus de pomme rafraîchissant.', price: '16 DH' },
      { name: 'Banane', description: 'Boisson froide à la banane.', price: '16 DH' },
      { name: 'Citron', description: 'Citron pressé, servi bien frais.', price: '16 DH' },
      { name: 'Fraise', description: 'Boisson fruitée à la fraise.', price: '18 DH' },
      { name: 'Pêche', description: 'Saveur pêche douce et parfumée.', price: '18 DH' },
      { name: 'Avocat', description: 'Boisson onctueuse à base d’avocat.', price: '18 DH' },
      { name: 'Panaché', description: 'Mélange de jus de fruits variés.', price: '18 DH' },
      { name: 'Citron gingembre', description: 'Citron frais et pointe de gingembre.', price: '16 DH' },
      { name: 'Mangue', description: 'Jus de mangue généreux.', price: '20 DH' },
      { name: 'Avocat et fruits secs', description: 'Boisson gourmande avocat et fruits secs.', price: '20 DH' },
    ],
  },
  {
    id: 'eaux-sodas',
    title: 'Eaux & sodas',
    subtitle: 'Les indispensables pour accompagner vos repas.',
    items: [
      { name: 'Eau minérale 33 cl', description: 'Bouteille d’eau minérale.', price: '03 DH' },
      { name: 'Eau minérale 50 cl', description: 'Bouteille d’eau minérale.', price: '07 DH' },
      { name: 'Boisson gazeuse', description: 'Sélection de sodas.', price: '12 DH' },
      { name: 'Soda', description: 'Boisson pétillante au choix.', price: '14 DH' },
    ],
  },
  {
    id: 'mojitos',
    title: 'Mojitos',
    subtitle: 'Recettes fraîches et parfumées.',
    items: [
      { name: 'Virgin', description: 'Mojito sans alcool, menthe et citron vert.', price: '22 DH' },
      { name: 'Fruits rouges', description: 'Mojito aux fruits rouges.', price: '27 DH' },
      { name: 'Mangue', description: 'Mojito à la mangue.', price: '27 DH' },
      { name: 'Tropical', description: 'Mélange exotique de fruits.', price: '27 DH' },
      { name: 'Blue curaçao', description: 'Mojito bleu, notes agrumes.', price: '27 DH' },
      { name: 'Pomme verte', description: 'Mojito à la pomme verte.', price: '27 DH' },
    ],
  },
  {
    id: 'milkshakes',
    title: 'Milkshakes',
    subtitle: 'Onctueux et gourmands.',
    items: [
      { name: 'Vanille', description: 'Milkshake vanille classique.', price: '25 DH' },
      { name: 'Chocolat', description: 'Milkshake chocolat riche en cacao.', price: '25 DH' },
      { name: 'Fraise', description: 'Milkshake aux fraises.', price: '25 DH' },
      {
        name: 'Vanille / Chocolat',
        description: 'Duo vanille et chocolat, pour les indécis.',
        price: '30 DH',
      },
    ],
  },
  {
    id: 'smoothies-lait',
    title: 'Smoothies – base lait',
    subtitle: 'Smoothies crémeux.',
    items: [
      { name: 'Banane', description: 'Smoothie banane au lait.', price: '25 DH' },
      { name: 'Pomme', description: 'Smoothie pomme au lait.', price: '25 DH' },
      { name: 'Avocat', description: 'Smoothie avocat au lait.', price: '25 DH' },
      { name: 'Fruits rouges', description: 'Smoothie fruits rouges au lait.', price: '25 DH' },
    ],
  },
  {
    id: 'smoothies-orange',
    title: 'Smoothies – base orange',
    subtitle: 'Smoothies fruités à base de jus d’orange.',
    items: [
      { name: 'Ananas', description: 'Smoothie ananas et orange.', price: '30 DH' },
      { name: 'Mangue', description: 'Smoothie mangue et orange.', price: '30 DH' },
      { name: 'Fruits rouges', description: 'Smoothie fruits rouges et orange.', price: '30 DH' },
    ],
  },
  {
    id: 'pancakes',
    title: 'Pancakes',
    subtitle: 'Pancakes gourmands préparés à la minute.',
    items: [
      { name: 'Nutella', description: 'Pancakes nappés de Nutella.', price: '25 DH' },
      { name: 'Miel fruits secs', description: 'Pancakes au miel et fruits secs.', price: '25 DH' },
      { name: 'Nutella banane', description: 'Nutella et rondelles de banane.', price: '28 DH' },
      { name: 'Caramel chocolat', description: 'Caramel et sauce chocolat.', price: '28 DH' },
      { name: 'Chocolat pistache', description: 'Chocolat et éclats de pistache.', price: '28 DH' },
      { name: 'Vogliamo', description: 'Création signature de la maison.', price: '36 DH' },
    ],
  },
  {
    id: 'crepes',
    title: 'Crêpes sucrées & salées',
    subtitle: 'Un choix de crêpes généreuses.',
    items: [
      { name: 'Nutella', description: 'Crêpe au Nutella.', price: '18 DH' },
      { name: 'Kinder bueno ou lotus', description: 'Crêpe au Kinder Bueno ou pâte Lotus.', price: '25 DH' },
      { name: 'Nutella banane', description: 'Crêpe Nutella et banane.', price: '28 DH' },
      { name: 'Nutella fruits mixtes', description: 'Crêpe Nutella et mélange de fruits.', price: '34 DH' },
      { name: 'Nutella pistache', description: 'Crêpe Nutella et pistache.', price: '30 DH' },
      { name: 'Vogliamo', description: 'Crêpe signature sucrée.', price: '35 DH' },
      {
        name: 'Crêpe la Dindonneau',
        description: 'Crêpe salée gourmande (jambon, fromage, sauce blanche…).',
        price: '35 DH',
      },
      {
        name: 'Crêpe Vogliamo',
        description: 'Crêpe spéciale de la maison, très généreuse.',
        price: '40 DH',
      },
    ],
  },
  {
    id: 'petits-dejeuners',
    title: 'Petits-déjeuners gourmands',
    subtitle: 'Formules complètes pour bien commencer la journée.',
    items: [
      { name: 'Tradition Fassi', description: 'Petit-déjeuner inspiré des saveurs fassies.', price: '35 DH' },
      { name: 'Ftor Chamali', description: 'Formule gourmande aux accents du Nord.', price: '38 DH' },
      { name: 'Escapade sicilienne', description: 'Déjeuner aux inspirations méditerranéennes.', price: '40 DH' },
      { name: 'Ftor Gourmand', description: 'Formule très généreuse pour les grandes faims.', price: '48 DH' },
      { name: 'Ftor Andalou', description: 'Saveurs andalouses et produits variés.', price: '33 DH' },
      { name: 'Ftor Express', description: 'Petit-déjeuner rapide et complet.', price: '23 DH' },
      { name: 'Ftor Hollandais', description: 'Formule inspirée du brunch hollandais.', price: '35 DH' },
      { name: 'Ftor Kids', description: 'Petit-déjeuner adapté aux enfants.', price: '28 DH' },
    ],
  },
  {
    id: 'mocktails',
    title: 'Mocktails',
    subtitle: 'Cocktails sans alcool rafraîchissants.',
    items: [
      { name: 'Pina colada', description: 'Saveurs ananas et coco, sans alcool.', price: '30 DH' },
      { name: 'Blue hawaïen', description: 'Mocktail bleu exotique.', price: '30 DH' },
      { name: 'Bora Bora', description: 'Cocktail tropical sans alcool.', price: '30 DH' },
    ],
  },
  {
    id: 'ice-vogliamo',
    title: 'Ice Vogliamo',
    subtitle: 'Boissons glacées à base de café ou de thé.',
    items: [
      { name: 'Ice Coffee', description: 'Café glacé rafraîchissant.', price: '25 DH' },
      { name: 'Ice Latte', description: 'Latte glacé onctueux.', price: '25 DH' },
      { name: 'Ice Tea', description: 'Thé glacé parfumé.', price: '25 DH' },
    ],
  },
];

function MenuSection() {
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="mb-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-coffee-500">Menu</p>
        <h2 className="mt-3 font-heading text-3xl text-espresso md:text-4xl">
          Un menu complet pour toutes vos envies
        </h2>
        <p className="mt-3 text-sm text-coffee-900/80 md:text-base">
          Classiques chauds et froids, smoothies, pancakes, crêpes, petits-déjeuners gourmands et plus encore :
          découvrez la carte Vogliamo Coffee Shop.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {categories.map((category) => (
          <div
            key={category.id}
            className="rounded-3xl bg-cream-50/80 p-6 shadow-sm ring-1 ring-cream-200/60 backdrop-blur-sm"
          >
            <h3 className="font-heading text-xl text-espresso">{category.title}</h3>
            {category.subtitle && (
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-coffee-500">
                {category.subtitle}
              </p>
            )}
            <div className="mt-4 space-y-4">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-4 border-b border-cream-200/80 pb-3 last:border-none last:pb-0"
                >
                  <div>
                    <p className="font-medium text-coffee-900">{item.name}</p>
                    {item.description && (
                      <p className="mt-1 text-xs text-coffee-900/70 md:text-sm">{item.description}</p>
                    )}
                  </div>
                  <p className="whitespace-nowrap text-sm font-semibold text-espresso">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuSection;

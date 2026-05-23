import { MenuItem, TastingCourse, WinePairing, GalleryPhoto } from './types';

// Import all local assets
import heroImage from '@/assets/hero.jpeg';
import courseTomato from '@/assets/tomato.jpeg';
import courseScallop from '@/assets/scallop.jpeg';
import courseDuck from '@/assets/duck.jpeg';
import courseCacao from '@/assets/cacao.jpeg';
import menuTartare from '@/assets/tartare.jpeg';
import menuOctopus from '@/assets/octopus.jpeg';
import menuMushrooms from '@/assets/mushrooms.jpeg';
import menuVenison from '@/assets/venison.jpeg';
import menuHalibut from '@/assets/halibut.jpeg';
import menuCauliflower from '@/assets/cauliflower.jpeg';
import menuHazelnut from '@/assets/millefeuille.jpeg';
import menuPear from '@/assets/pear.jpeg';
import gallerySanctuary from '@/assets/booths.jpeg';
import galleryPlating from '@/assets/plating.jpeg';
import galleryBeetroot from '@/assets/beetroot.jpeg';
import galleryCopperBar from '@/assets/bar.jpeg';
import galleryStripSteak from '@/assets/steak.jpeg';
import galleryCrucibleHearth from '@/assets/hearth_baking.jpeg';
import galleryPrivateChamber from '@/assets/private_room.jpeg';
import gallerySquash from '@/assets/squash.jpeg';
import galleryBread from '@/assets/sourdough.jpeg';
import galleryCellar from '@/assets/cellar.jpeg';
import galleryMossSorbet from '@/assets/sorbet.jpeg';
import gallerySommelier from '@/assets/sommelier.jpeg';
import galleryTrout from '@/assets/trout.jpeg';
import galleryLarder from '@/assets/larder.jpeg';
import galleryIgniting from '@/assets/igniting.jpeg';

export const HERO_IMAGE = heroImage;

export const TASTING_COURSES: TastingCourse[] = [
  {
    id: 'tc1',
    act: 'ACT I . FLORA',
    title: 'Smoked Heirloom Tomato',
    description: 'Whipped artisanal ricotta, compressed heirloom cucumber, sweet basil emulsion, charred sourdough sand.',
    badge: 'SMOKED',
    labels: ['VG', 'GF'],
    imageUrl: courseTomato
  },
  {
    id: 'tc2',
    act: 'ACT II . OCEAN',
    title: 'Diver Scallop Crudo',
    description: 'White ponzu, hand-pickled sea grapes, frozen finger lime pearls, local jalapeño oil infusion.',
    badge: 'RAW',
    labels: ['GF'],
    imageUrl: courseScallop
  },
  {
    id: 'tc3',
    act: 'ACT III . HEARTH',
    title: 'Ember-Roasted Duck',
    description: 'Aged balsamic blackberry glaze, charred local chicory, roasted parsnip purée, fermented wild forest berries jus.',
    badge: 'FIRE',
    labels: ['DF', 'GF'],
    imageUrl: courseDuck
  },
  {
    id: 'tc4',
    act: 'ACT IV . FINALE',
    title: 'Bitter Cacao & Smoke',
    description: 'Lapsang Souchong smoked tea infused ganache, charcoal tuile, flakes of pure edible 24k gold leaf.',
    badge: 'INTERLUDE',
    labels: ['VG', 'GF'],
    imageUrl: courseCacao
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Preludes
  {
    id: 'ap1',
    name: 'Wagyu Beef Tartare',
    description: 'Smoked quail egg yolk, roasted bone marrow reduction, house sourdough crisps, caper leaf essence.',
    price: 32,
    category: 'prelude',
    labels: ['NF'],
    imageUrl: menuTartare
  },
  {
    id: 'ap2',
    name: 'Charred Octopus',
    description: 'Spiced Nduja emulsion, sea-salted fingerling potatoes, hand-whipped salsa verde infusion.',
    price: 28,
    category: 'prelude',
    labels: ['GF', 'DF'],
    imageUrl: menuOctopus
  },
  {
    id: 'ap3',
    name: 'Wild Forest Mushrooms',
    description: 'Ember-charred chanterelles, porcini emulsion, thyme oil, roasted chestnut crumble.',
    price: 26,
    category: 'prelude',
    labels: ['VG', 'GF'],
    imageUrl: menuMushrooms
  },
  // Mains
  {
    id: 'mn1',
    name: 'Venison Loin',
    description: 'Crushed juniper berry crust, salt-baked heirloom celeriac, organic elderberry reductions, pine smoke.',
    price: 54,
    category: 'main',
    labels: ['GF', 'NF'],
    imageUrl: menuVenison
  },
  {
    id: 'mn2',
    name: 'Halibut En Papillote',
    description: 'Hand-harvested fennel pollen, melt-in-mouth confit leeks, champagne beurre blanc sauce.',
    price: 48,
    category: 'main',
    labels: ['GF'],
    imageUrl: menuHalibut
  },
  {
    id: 'mn3',
    name: 'Charred Cauliflower Hearth',
    description: 'Heirloom saffron-perfumed cream, black truffle oil, toasted pine nut dust, wild sorrel.',
    price: 40,
    category: 'main',
    labels: ['VG', 'GF'],
    imageUrl: menuCauliflower
  },
  // Desserts
  {
    id: 'ds1',
    name: 'Roasted Hazelnut Milles-Feuilles',
    description: 'Smoked caramelized butter cream, dark cocoa nibs, single-estate cold-pressed olive oil drizzle.',
    price: 22,
    category: 'dessert',
    labels: ['VG'],
    imageUrl: menuHazelnut
  },
  {
    id: 'ds2',
    name: 'Spiced Pear & Amber Honey',
    description: 'Oak-barreled honey ice cream, bourbon-poached skin pear, ginger crisp crumbles.',
    price: 20,
    category: 'dessert',
    labels: ['VG', 'GF'],
    imageUrl: menuPear
  }
];

export const WINE_PAIRINGS: WinePairing[] = [
  {
    name: 'Sommelier Standard Pairing',
    price: 95,
    description: 'A thoughtful journey matching four exquisite organic and biodynamic estates that mirrors the progressive intensity & smoke profiles of the kitchen.',
    notes: [
      '2021 Keller Riesling Limestone Dry (Germany) - Clean, high acidity balancing ACT I and ACT II',
      '2018 Domaine de Trevallon (Provence, France) - Complex herbaceous syrah blend perfectly framing the Ember-Roasted Duck (ACT III)'
    ]
  },
  {
    name: 'Grand Cru Reserve Pairing',
    price: 165,
    description: 'A rare and historic collection of prestige vintages, limited series reserve bottles, and curated icons selected directly from our cellar vaults.',
    notes: [
      '2015 Dom Pérignon Brut Champagne - Exquisite chalky yeast notes highlighting ACT I and II delicacies',
      '2012 Château Palmer Margaux (Bordeaux, France) - Velvety tannins & forest-floor earth perfectly elevating our signature Wagyu & venison'
    ]
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    url: gallerySanctuary,
    category: 'space',
    title: 'The Sanctuary Booths',
    description: 'Deep chestnut leather and custom textured walnut paneling in our primary room, illuminated by soft ember spotlights.',
    aspect: 'wide'
  },
  {
    id: 'g2',
    url: galleryPlating,
    category: 'craft',
    title: 'Plating the Micro-Season',
    description: 'Sub-millimeter alignment of wild wood sorrel on fine handmade porcelain by our culinary artisans.',
    aspect: 'tall'
  },
  {
    id: 'g3',
    url: galleryBeetroot,
    category: 'plates',
    title: 'Ember Beetroot Harmony',
    description: 'Delicately dehydrated heirloom beets served over roasted walnut yogurt & pine-needle essence infusion.',
    aspect: 'square'
  },
  {
    id: 'g4',
    url: galleryCopperBar,
    category: 'space',
    title: 'Warm Copper & Spirits',
    description: 'An elegant glass partition reflecting dim brass candlelight, holding our small-batch amaro reserve.',
    aspect: 'wide'
  },
  {
    id: 'g5',
    url: galleryStripSteak,
    category: 'plates',
    title: '45-Day Dry Aged Strip',
    description: 'Cut mid-marbling and presented over slow-simmered rosemary ash oil and pristine wild thyme greens.',
    aspect: 'square'
  },
  {
    id: 'g6',
    url: galleryCrucibleHearth,
    category: 'craft',
    title: 'The Crucible Hearth',
    description: 'Direct contact cooking with cherrywood embers at temperatures exceeding nine hundred degrees.',
    aspect: 'tall'
  },
  {
    id: 'g7',
    url: galleryPrivateChamber,
    category: 'space',
    title: 'Private Chamber',
    description: 'An intimate enclave hosting up to twelve partners around a single slab of centuries-old fallen ash wood.',
    aspect: 'wide'
  },
  {
    id: 'g8',
    url: gallerySquash,
    category: 'plates',
    title: 'Smoked Heirloom Squash',
    description: 'Slow-cooked delicata squash glazed with elderberry sap syrup, mountain marjoram, and a light chestnut oil mist.',
    aspect: 'tall'
  },
  {
    id: 'g9',
    url: galleryBread,
    category: 'craft',
    title: 'Baking Heritage Sourdough',
    description: 'Sourdough loaves crusting over deep cherrywood embers inside our traditional brick hearth oven.',
    aspect: 'wide'
  },
  {
    id: 'g10',
    url: galleryCellar,
    category: 'space',
    title: 'Subterranean Vaults',
    description: 'A dim brick-lined corridor preserving our rare organic, biodynamic, and classical vintage bottles.',
    aspect: 'tall'
  },
  {
    id: 'g11',
    url: galleryMossSorbet,
    category: 'plates',
    title: 'Forest Moss Interlude',
    description: 'An iced slate of local sorrel and woodruff granita served over a wild pine-needle syrup base.',
    aspect: 'square'
  },
  {
    id: 'g12',
    url: gallerySommelier,
    category: 'craft',
    title: 'Elena Decanting Vintages',
    description: 'Our dynamic expert sommelier decanting natural and ancient clay amphora wines for dinner groups.',
    aspect: 'wide'
  },
  {
    id: 'g13',
    url: galleryTrout,
    category: 'plates',
    title: 'Flame-Seared River Trout',
    description: 'Sustainable English trout seared directly with white charcoal, accompanied by mountain sorrel and spring oil.',
    aspect: 'square'
  },
  {
    id: 'g14',
    url: galleryLarder,
    category: 'space',
    title: 'The Forager\'s Larder',
    description: 'An airy workshop filled with curing wood logs, hanging wild herbs, and selected regional botanical spices.',
    aspect: 'wide'
  },
  {
    id: 'g15',
    url: galleryIgniting,
    category: 'craft',
    title: 'Igniting the Hearth',
    description: 'The ancient custom of starting our hearth fire utilizing birch barks, seasoned oak, and direct flint spark.',
    aspect: 'tall'
  }
];

export const WORKTIME_AND_CONTACT = {
  address: '427 Chiaroscuro Way, Hearth District, London EC2M 3TB',
  phone: '+44 (0) 20 7946 0148',
  email: 'concierge@emberandivy.com',
  hours: [
    { days: 'Wednesday – Thursday', hours: '17:30 – 23:00' },
    { days: 'Friday – Saturday', hours: '17:00 – 00:00' },
    { days: 'Sunday Brunch Event', hours: '11:30 – 16:30' },
    { days: 'Monday – Tuesday', hours: 'Closed for sourcing and preparation' }
  ]
};

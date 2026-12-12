export type ShowcaseMode = 'bottles' | 'boxes';

export interface CraftNote {
  quote: string;
  author: string;
  date: string;
}

export interface SpecBadge {
  label: string;
  value: string;
  icon:
    | 'glass'
    | 'cap'
    | 'capacity'
    | 'neck'
    | 'finish'
    | 'custom'
    | 'board'
    | 'foil'
    | 'insert'
    | 'closure';
}

export interface ShowcaseItem {
  id: string;
  mode: ShowcaseMode;
  name: string;
  shortSpec: string;
  moq: string;
  category: string;
  collection: string;
  subtitle: string;
  image: string;
  gallery: string[];
  pairedId?: string;
  specs: {
    primary: string;
    closure: string;
    finish: string;
  };
  badges: SpecBadge[];
  description: string;
  notes: CraftNote[];
  featured?: boolean;
}

export interface SiteSettings {
  companyName: string;
  b2bBadge: string;
  b2bBannerText: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  logoUrl: string;
  heroLeftImage: string;
  heroRightBottleImage: string;
  heroRightBoxImage: string;
  aboutTitle: string;
  aboutDescription: string;
  footerHeadline: string;
  footerHeadlineAccent: string;
  adminPin: string;
}

export interface StoreState {
  bottles: ShowcaseItem[];
  boxes: ShowcaseItem[];
  settings: SiteSettings;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  companyName: 'WELMOX INTERNATIONAL',
  b2bBadge: 'B2B Bulk Orders Only · Wholesale Supply',
  b2bBannerText:
    'Exclusively B2B bulk manufacturing & wholesale packaging supply for perfume brands, bottlers & private labels.',
  address:
    'PKS Tower, NH 66 BYPASS, SERVICE ROAD, Ramanattukara, Kozhikode, 673633.',
  phone: '+91 904 877 3131',
  whatsapp: '919048773131',
  email: 'info@welmoxinternational.com',
  logoUrl: '/images/welmox-logo.jpg',
  heroLeftImage: '/images/editorial/banner-slate-atelier.jpg',
  heroRightBottleImage: '/images/editorial/banner-crimson-signature.jpg',
  heroRightBoxImage: '/images/boxes/box-obsidian-duo.jpg',
  aboutTitle: 'Architectural B2B packaging for distinctive fragrances.',
  aboutDescription:
    'Welmox International partners exclusively on B2B bulk orders with fragrance houses, bottlers, and private-label brands—delivering calibrated glass bottles and custom rigid boxes from our Kozhikode distribution hub.',
  footerHeadline: 'Explore our bulk packaging craft and connect with us to',
  footerHeadlineAccent: 'stay inspired.',
  adminPin: 'welmox2026',
};

export const BOTTLES: ShowcaseItem[] = [
  {
    id: 'amber-square-reserve',
    mode: 'bottles',
    name: 'Smoked Amber Reserve',
    shortSpec: '100 ml',
    moq: 'MOQ 500 pcs',
    category: 'Heavy Flint',
    collection: 'Nocturne',
    subtitle: 'Thick-Base Smoked Glass Flacon',
    image: '/images/bottles/bottle-amber-square.jpg',
    gallery: [
      '/images/bottles/bottle-amber-square.jpg',
      '/images/boxes/box-navy-magnetic.jpg',
    ],
    pairedId: 'navy-magnetic-coffret',
    specs: {
      primary: 'Extra-flint heavy-base glass, UV smoked amber tint',
      closure: 'Weighted brushed-gold cylindrical Zamac cap',
      finish: '15 mm FEA crimp neck, hot-foil ready front panel',
    },
    badges: [
      { label: 'Volume', value: '100 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Smoked Flint', icon: 'glass' },
      { label: 'Neck', value: 'FEA 15mm', icon: 'neck' },
      { label: 'Cap', value: 'Brushed Gold', icon: 'cap' },
      { label: 'Finish', value: 'UV Tint', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Engineered with an architectural thick glass base and gently tapered shoulders, Smoked Amber Reserve pairs dark optical depth with effortless fine-mist atomization for bulk commercial filling.',
    notes: [
      {
        quote:
          'The glass weight feels substantial in hand—our oud extraites sit beautifully behind the smoked amber wall without losing clarity.',
        author: 'Maison Al-Rawi',
        date: 'B2B Bulk Client',
      },
      {
        quote:
          'Seamless crimp collar alignment and zero rattle on the brushed Zamac cap. Looks bespoke straight off the filling line.',
        author: 'Atelier Nord',
        date: 'Production Partner',
      },
    ],
    featured: true,
  },
  {
    id: 'midnight-frosted-cylinder',
    mode: 'bottles',
    name: 'Midnight Frosted Cylinder',
    shortSpec: '100 ml',
    moq: 'MOQ 500 pcs',
    category: 'Frosted & Coated',
    collection: 'Royal Botanical',
    subtitle: 'Matte Navy Acid-Etched Flacon',
    image: '/images/bottles/bottle-navy-frosted.jpg',
    gallery: [
      '/images/bottles/bottle-navy-frosted.jpg',
      '/images/boxes/box-royal-floral.jpg',
    ],
    pairedId: 'royal-floral-coffret',
    specs: {
      primary: 'Soft-shoulder cylindrical glass with matte navy lacquer',
      closure: 'Mirror-polished gold aluminum overcap',
      finish: 'Velvet-touch frost coating with crisp screen-print zone',
    },
    badges: [
      { label: 'Volume', value: '100 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Acid Frosted', icon: 'glass' },
      { label: 'Neck', value: 'FEA 15mm', icon: 'neck' },
      { label: 'Cap', value: 'Mirror Gold', icon: 'cap' },
      { label: 'Finish', value: 'Soft Matte', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'A tactile midnight-navy soft-frosted cylinder designed to diffuse light into a velvety silhouette, crowned by a precision-turned gold cap.',
    notes: [
      {
        quote:
          'The matte navy coating resists fingerprints completely and creates a striking contrast against gold foil lettering.',
        author: 'Verve Parfums',
        date: 'Bulk Private Label',
      },
      {
        quote:
          'Pairs effortlessly with velvet-lined rigid lid boxes for high-end retail gifting.',
        author: 'Kora Studio',
        date: 'Creative Direction',
      },
    ],
    featured: true,
  },
  {
    id: 'porcelain-crown-flacon',
    mode: 'bottles',
    name: 'Porcelain Crown Flacon',
    shortSpec: '100 ml',
    moq: 'MOQ 1,000 pcs',
    category: 'Bespoke Editions',
    collection: 'Porcelain Heritage',
    subtitle: 'Domed Glass & Ceramic Collar',
    image: '/images/bottles/bottle-porcelain-crown.jpg',
    gallery: [
      '/images/bottles/bottle-porcelain-crown.jpg',
      '/images/boxes/box-porcelain-tube.jpg',
    ],
    pairedId: 'porcelain-floral-tube',
    specs: {
      primary: 'Crystal-clear domed glass with recessed base collar',
      closure: 'Sculpted porcelain-white flared crown cap & gold ring',
      finish: 'Wrap-around botanical transfer band at base',
    },
    badges: [
      { label: 'Volume', value: '100 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Domed Flint', icon: 'glass' },
      { label: 'Neck', value: 'Gold Collar', icon: 'neck' },
      { label: 'Cap', value: 'Crown Resin', icon: 'cap' },
      { label: 'Finish', value: 'Ceramic Wrap', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      'Inspired by heirloom ceramic vessels, this rounded flacon combines pure optical glass clarity with a decorative floral base ring and signature flared crown cap.',
    notes: [
      {
        quote:
          'Customers keep this bottle on their dresser long after the fragrance finishes—the crown cap silhouette stands out instantly on shelves.',
        author: 'Safa Aromatics',
        date: 'Wholesale Collection',
      },
    ],
  },
  {
    id: 'ivory-cube-flacon',
    mode: 'bottles',
    name: 'Ivory Cube Architecture',
    shortSpec: '75 ml',
    moq: 'MOQ 500 pcs',
    category: 'Heavy Flint',
    collection: 'Yana Minimal',
    subtitle: 'Low-Profile Rectangular Crystal',
    image: '/images/bottles/bottle-ivory-cube.jpg',
    gallery: [
      '/images/bottles/bottle-ivory-cube.jpg',
      '/images/boxes/box-ivory-hinged.jpg',
    ],
    pairedId: 'ivory-hinged-box',
    specs: {
      primary: 'Optical-grade rectangular flint glass with thick floor',
      closure: 'Oversized matte ivory lacquered cube cap',
      finish: 'Ultra-clean concealed dip tube & chamfered corners',
    },
    badges: [
      { label: 'Volume', value: '75 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Optical Clear', icon: 'glass' },
      { label: 'Neck', value: 'Invisible Crimp', icon: 'neck' },
      { label: 'Cap', value: 'Ivory Cube', icon: 'cap' },
      { label: 'Finish', value: 'Chamfered', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Minimalist proportions defined by a wide glass stance and an architectural cube cap—built for understated niche perfumery lines.',
    notes: [
      {
        quote:
          'The balance between the oversized ivory cap and low-profile glass block feels editorial and timeless.',
        author: 'Studio Yana',
        date: 'Niche Fragrance House',
      },
    ],
  },
  {
    id: 'amber-facet-scintilla',
    mode: 'bottles',
    name: 'Faceted Amber Monolith',
    shortSpec: '50 ml',
    moq: 'MOQ 500 pcs',
    category: 'Heavy Flint',
    collection: 'Scintilla',
    subtitle: 'Sharp-Edged Cognac Glass',
    image: '/images/bottles/bottle-amber-facet.jpg',
    gallery: [
      '/images/bottles/bottle-amber-facet.jpg',
      '/images/boxes/box-terracotta-shoulder.jpg',
    ],
    pairedId: 'terracotta-shoulder-box',
    specs: {
      primary: 'Crisp-cornered thick glass with polished inner well',
      closure: 'Asymmetrical faceted matte-black cap & brass collar',
      finish: 'High-clarity crystal polish for warm amber juices',
    },
    badges: [
      { label: 'Volume', value: '50 ml', icon: 'capacity' },
      { label: 'Glass', value: 'High Clarity', icon: 'glass' },
      { label: 'Neck', value: 'Brass Collar', icon: 'neck' },
      { label: 'Cap', value: 'Faceted Black', icon: 'cap' },
      { label: 'Finish', value: 'Fire Polished', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Designed for angled-shoulder display boxes, this sharp-edged bottle pairs warm amber light refraction with a sculptural matte black cap.',
    notes: [
      {
        quote:
          'Precision tolerances let the bottle sit flush inside angled presentation trays without shifting during transit.',
        author: 'Gost Scintilla',
        date: 'Packaging Engineering',
      },
    ],
  },
  {
    id: 'emerald-facet-atelier',
    mode: 'bottles',
    name: 'Emerald Atelier Tall',
    shortSpec: '100 ml',
    moq: 'MOQ 1,000 pcs',
    category: 'Frosted & Coated',
    collection: 'Emerald Edition',
    subtitle: 'Translucent Tinted Facet Bottle',
    image: '/images/bottles/bottle-emerald-facet.jpg',
    gallery: [
      '/images/bottles/bottle-emerald-facet.jpg',
      '/images/boxes/box-emerald-atelier.jpg',
    ],
    pairedId: 'emerald-atelier-set',
    specs: {
      primary: 'Vertical-faceted emerald translucent sprayed glass',
      closure: 'Knurled brushed brass cylindrical cap',
      finish: 'Gradient emerald-to-clear base reveal',
    },
    badges: [
      { label: 'Volume', value: '100 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Emerald Spray', icon: 'glass' },
      { label: 'Neck', value: 'FEA 15mm', icon: 'neck' },
      { label: 'Cap', value: 'Brushed Brass', icon: 'cap' },
      { label: 'Finish', value: 'Faceted', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      'Vertical facets catch ambient light across deep emerald translucent glass, making every bottle look jewel-cut on retail shelves.',
    notes: [
      {
        quote:
          'Rich jewel-tone translucency that retains liquid level visibility while matching emerald foil cartons.',
        author: 'Solis Botanicals',
        date: 'Retail Display Review',
      },
    ],
  },
  {
    id: 'crystal-diamond-duo',
    mode: 'bottles',
    name: 'Crystal Diamond Flacon',
    shortSpec: '100 ml',
    moq: 'MOQ 500 pcs',
    category: 'Crystal & Heritage',
    collection: 'Lorensy Duo',
    subtitle: 'Diamond-Stopper Luxury Square',
    image: '/images/bottles/bottle-crystal-diamond.jpg',
    gallery: [
      '/images/bottles/bottle-crystal-diamond.jpg',
      '/images/boxes/box-obsidian-duo.jpg',
    ],
    pairedId: 'obsidian-silk-duo',
    specs: {
      primary: 'Super-flint square flacon with beveled shoulder frame',
      closure: 'Multi-faceted diamond-cut crystal cap with gold collar',
      finish: 'Recessed front label plaque area for metallic badges',
    },
    badges: [
      { label: 'Volume', value: '100 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Super Flint', icon: 'glass' },
      { label: 'Neck', value: 'Gold Ferrule', icon: 'neck' },
      { label: 'Cap', value: 'Diamond Cut', icon: 'cap' },
      { label: 'Finish', value: 'Label Recess', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Classic Parisian square architecture upgraded with a recessed front label frame and sparkling faceted crystal stopper—ideal for bulk gift-set runs.',
    notes: [
      {
        quote:
          'Inside our black satin duo coffret, twin Crystal Diamond flacons deliver unforgettable unboxing drama.',
        author: 'Lorensy Fragrance',
        date: 'Gift Set Edition',
      },
    ],
  },
  {
    id: 'crimson-sculpt-edition',
    mode: 'bottles',
    name: 'Crimson Sculpt Flacon',
    shortSpec: '75 ml',
    moq: 'MOQ 1,000 pcs',
    category: 'Bespoke Editions',
    collection: 'Avant-Garde',
    subtitle: 'Organic Lacquered Silhouette',
    image: '/images/bottles/bottle-crimson-sculpt.jpg',
    gallery: [
      '/images/bottles/bottle-crimson-sculpt.jpg',
      '/images/editorial/banner-crimson-signature.jpg',
    ],
    specs: {
      primary: 'Custom-moulded organic curved glass body',
      closure: 'High-gloss lacquered crimson spherical cap',
      finish: 'Full-body automotive-grade gloss red lacquer',
    },
    badges: [
      { label: 'Volume', value: '75 ml', icon: 'capacity' },
      { label: 'Glass', value: 'Custom Mould', icon: 'glass' },
      { label: 'Neck', value: 'Hidden Press', icon: 'neck' },
      { label: 'Cap', value: 'Gloss Sphere', icon: 'cap' },
      { label: 'Finish', value: 'Crimson Gloss', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      'A sculptural departure from rigid geometry—smooth organic curves dipped in high-gloss crimson lacquer for statement counter presence.',
    notes: [
      {
        quote:
          'Feels like modern sculpture. Zero visible seams and mirror-deep crimson finish.',
        author: 'Kora Editorial',
        date: 'Custom Mould Study',
      },
    ],
  },
];

export const BOXES: ShowcaseItem[] = [
  {
    id: 'navy-magnetic-coffret',
    mode: 'boxes',
    name: 'Navy Magnetic Flip Coffret',
    shortSpec: 'Magnetic Rigid',
    moq: 'MOQ 500 pcs',
    category: 'Magnetic & Hinged',
    collection: 'Ritz Heritage',
    subtitle: 'Double-Door Linen Rigid Presentation Box',
    image: '/images/boxes/box-navy-magnetic.jpg',
    gallery: [
      '/images/boxes/box-navy-magnetic.jpg',
      '/images/bottles/bottle-amber-square.jpg',
    ],
    pairedId: 'amber-square-reserve',
    specs: {
      primary: '1400 gsm greyboard wrapped in textured midnight linen paper',
      closure: 'Concealed neodymium dual-flap magnetic lock',
      finish: 'Interior gold foil crest & fitted die-cut bottle plinth',
    },
    badges: [
      { label: 'Board', value: '1400 gsm', icon: 'board' },
      { label: 'Closure', value: 'Magnetic Flap', icon: 'closure' },
      { label: 'Foil', value: 'Champagne Gold', icon: 'foil' },
      { label: 'Insert', value: 'Wrapped Plinth', icon: 'insert' },
      { label: 'Wrap', value: 'Midnight Linen', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Architectural dual-axis presentation box: the upper lid lifts to reveal an inner gold-foiled emblem while the front apron folds down smoothly for a stage-like reveal.',
    notes: [
      {
        quote:
          'The folding front flap transforms the box itself into a boutique display stand.',
        author: 'Ritz Fragrance Atelier',
        date: 'B2B Commission',
      },
      {
        quote:
          'Tight mitered edges and whisper-soft magnetic snap give unmistakable luxury cues.',
        author: 'Welmox QC Lab',
        date: 'Structural Spec',
      },
    ],
    featured: true,
  },
  {
    id: 'royal-floral-coffret',
    mode: 'boxes',
    name: 'Royal Botanical Foil Box',
    shortSpec: 'Lift-Off Rigid',
    moq: 'MOQ 500 pcs',
    category: 'Lift-Off & Drawer',
    collection: 'Royal Botanical',
    subtitle: 'Gold Foil Embossed Lid & Velvet Tray',
    image: '/images/boxes/box-royal-floral.jpg',
    gallery: [
      '/images/boxes/box-royal-floral.jpg',
      '/images/bottles/bottle-navy-frosted.jpg',
    ],
    pairedId: 'midnight-frosted-cylinder',
    specs: {
      primary: '1200 gsm rigid telescope box in deep Prussian blue wrap',
      closure: 'Precision friction-fit lid with matching ribbon hangtag',
      finish: 'All-over gold botanical hot-foil stamping & cream velvet bed',
    },
    badges: [
      { label: 'Board', value: '1200 gsm', icon: 'board' },
      { label: 'Closure', value: 'Telescope Lid', icon: 'closure' },
      { label: 'Foil', value: 'Micro-Detail Gold', icon: 'foil' },
      { label: 'Insert', value: 'Cream Velvet', icon: 'insert' },
      { label: 'Wrap', value: 'Matte Indigo', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Intricate botanical filigree hot-stamped in crisp gold foil around a central brand medallion, paired with a recessed cream velvet bottle cradle and matching swing tag.',
    notes: [
      {
        quote:
          'Even the finest botanical hairlines stamped cleanly without bridging—the cream velvet tray elevates the frosted bottle.',
        author: 'Heritage Scents',
        date: 'Bulk Collector Run',
      },
    ],
    featured: true,
  },
  {
    id: 'botanical-drawer-slider',
    mode: 'boxes',
    name: 'Forest Embossed Drawer Box',
    shortSpec: 'Ribbon Slider',
    moq: 'MOQ 1,000 pcs',
    category: 'Lift-Off & Drawer',
    collection: 'Botanical Craft',
    subtitle: 'Tactile Debossed Sleeve & Pull Drawer',
    image: '/images/boxes/box-botanical-drawer.jpg',
    gallery: ['/images/boxes/box-botanical-drawer.jpg'],
    specs: {
      primary: '1200 gsm matte olive-forest paperboard sleeve & inner drawer',
      closure: 'Smooth-glide matchbox drawer with grosgrain ribbon pull',
      finish: 'Multi-level blind & metallic green-gold leaf embossing',
    },
    badges: [
      { label: 'Board', value: '1200 gsm', icon: 'board' },
      { label: 'Closure', value: 'Ribbon Drawer', icon: 'closure' },
      { label: 'Foil', value: 'Tone-on-Tone', icon: 'foil' },
      { label: 'Insert', value: 'EVA / Foam', icon: 'insert' },
      { label: 'Wrap', value: 'Matte Forest', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      'Sculpted concentric leaf veins rise directly from matte forest-green board, sliding open via a color-matched grosgrain ribbon pull-tab.',
    notes: [
      {
        quote:
          'Customers instinctively run their fingers across the embossed leaf ridges—an unforgettable tactile signature.',
        author: 'Verdant Parfums',
        date: 'Botanical Series',
      },
    ],
  },
  {
    id: 'terracotta-shoulder-box',
    mode: 'boxes',
    name: 'Scintilla Angled Shoulder Box',
    shortSpec: 'Angled Shoulder',
    moq: 'MOQ 500 pcs',
    category: 'Shoulder & Angled',
    collection: 'Scintilla',
    subtitle: 'Architectural Diagonal-Cut Rigid Box',
    image: '/images/boxes/box-terracotta-shoulder.jpg',
    gallery: [
      '/images/boxes/box-terracotta-shoulder.jpg',
      '/images/bottles/bottle-amber-facet.jpg',
    ],
    pairedId: 'amber-facet-scintilla',
    specs: {
      primary: '1300 gsm uncoated terracotta specialty paper over rigid board',
      closure: 'Diagonal lift-off hood resting on stepped base shoulder',
      finish: 'High-density black screen typography with zero edge fray',
    },
    badges: [
      { label: 'Board', value: '1300 gsm', icon: 'board' },
      { label: 'Closure', value: 'Angled Hood', icon: 'closure' },
      { label: 'Foil', value: 'Satin Black', icon: 'foil' },
      { label: 'Insert', value: 'Stepped Base', icon: 'insert' },
      { label: 'Wrap', value: 'Clay Uncoated', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'A sleek terracotta monolith that splits along a clean 45-degree angle—revealing the flacon inside an architectural display cradle.',
    notes: [
      {
        quote:
          'The diagonal silhouette frames the bottle immediately once unboxed on retail counters.',
        author: 'Gost Scintilla',
        date: 'Retail Display Line',
      },
    ],
  },
  {
    id: 'aurelia-gold-cut',
    mode: 'boxes',
    name: 'Aurelia Brushed Gold Monolith',
    shortSpec: 'Diagonal Rigid',
    moq: 'MOQ 500 pcs',
    category: 'Shoulder & Angled',
    collection: 'Aurelia',
    subtitle: 'Metallic Gold Angled Cut Presentation',
    image: '/images/boxes/box-aurelia-gold.jpg',
    gallery: ['/images/boxes/box-aurelia-gold.jpg'],
    specs: {
      primary: 'Heavyweight 1500 gsm board in shimmer brushed-gold wrap',
      closure: 'Precision-milled diagonal split with die-cut emblem window',
      finish: 'Flocked obsidian velvet interior cavity & blind-debossed wordmark',
    },
    badges: [
      { label: 'Board', value: '1500 gsm', icon: 'board' },
      { label: 'Closure', value: 'Precision Split', icon: 'closure' },
      { label: 'Foil', value: 'Blind Deboss', icon: 'foil' },
      { label: 'Insert', value: 'Black Flocked', icon: 'insert' },
      { label: 'Wrap', value: 'Brushed Gold', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Sharp geometric luxury crafted in brushed metallic gold paper with an obsidian-flocked interior cradle for ultra-prestige extrait launches.',
    notes: [
      {
        quote:
          'Zero light gap along the diagonal seam when closed—museum-grade rigid board construction.',
        author: 'Welmox Structural Team',
        date: 'High-Prestige Series',
      },
    ],
  },
  {
    id: 'ivory-hinged-box',
    mode: 'boxes',
    name: 'Yana Ivory Hinged Coffret',
    shortSpec: 'Hinged Suede',
    moq: 'MOQ 500 pcs',
    category: 'Magnetic & Hinged',
    collection: 'Yana Minimal',
    subtitle: 'Diagonal-Hinged Ivory Presentation Box',
    image: '/images/boxes/box-ivory-hinged.jpg',
    gallery: [
      '/images/boxes/box-ivory-hinged.jpg',
      '/images/bottles/bottle-ivory-cube.jpg',
    ],
    pairedId: 'ivory-cube-flacon',
    specs: {
      primary: '1400 gsm lacquered ivory board with concealed brass hinge',
      closure: 'Angled clamshell hinge with soft-close alignment',
      finish: 'Champagne suede inner lining & metallic gold signature script',
    },
    badges: [
      { label: 'Board', value: '1400 gsm', icon: 'board' },
      { label: 'Closure', value: 'Brass Hinge', icon: 'closure' },
      { label: 'Foil', value: 'Gold Script', icon: 'foil' },
      { label: 'Insert', value: 'Alcantara Suede', icon: 'insert' },
      { label: 'Wrap', value: 'Warm Ivory', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Pure bridal-ivory geometry featuring a concealed brass rear hinge and champagne suede nest, opening cleanly at a 45-degree stage angle.',
    notes: [
      {
        quote:
          'The concealed hinge lets the lid stay open at showcase angle for boutique counter merchandising.',
        author: 'Studio Yana',
        date: 'Flagship Display',
      },
    ],
  },
  {
    id: 'obsidian-silk-duo',
    mode: 'boxes',
    name: 'Obsidian Silk Duo Coffret',
    shortSpec: 'Twin Gift Box',
    moq: 'MOQ 500 pcs',
    category: 'Magnetic & Hinged',
    collection: 'Lorensy Duo',
    subtitle: 'Matte Black Magnetic Satin-Lined Set',
    image: '/images/boxes/box-obsidian-duo.jpg',
    gallery: [
      '/images/boxes/box-obsidian-duo.jpg',
      '/images/bottles/bottle-crystal-diamond.jpg',
    ],
    pairedId: 'crystal-diamond-duo',
    specs: {
      primary: '1500 gsm matte carbon-black rigid book-style magnetic box',
      closure: 'Full-length magnetic flap with crisp 90° spine',
      finish: 'Draped black satin silk insert for dual 100 ml flacons & gold crest',
    },
    badges: [
      { label: 'Board', value: '1500 gsm', icon: 'board' },
      { label: 'Closure', value: 'Book Magnetic', icon: 'closure' },
      { label: 'Foil', value: 'Royal Gold', icon: 'foil' },
      { label: 'Insert', value: 'Black Satin Silk', icon: 'insert' },
      { label: 'Wrap', value: 'Soft-Touch Black', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
    ],
    description:
      'Built for dual-fragrance discovery sets and His & Hers bulk gift collections, pairing soft-touch matte black exteriors with hand-draped satin silk bedding.',
    notes: [
      {
        quote:
          'Satin-draped foam holds twin glass flacons securely through international shipping while looking opulent on reveal.',
        author: 'Lorensy Fragrance',
        date: 'Export Gift Line',
      },
    ],
  },
  {
    id: 'emerald-atelier-set',
    mode: 'boxes',
    name: 'Emerald & Gold Modular Set',
    shortSpec: 'Modular Rigid',
    moq: 'MOQ 1,000 pcs',
    category: 'Shoulder & Angled',
    collection: 'Emerald Edition',
    subtitle: 'Metallic Foil Carton & Angled Display Tray',
    image: '/images/boxes/box-emerald-atelier.jpg',
    gallery: [
      '/images/boxes/box-emerald-atelier.jpg',
      '/images/bottles/bottle-emerald-facet.jpg',
    ],
    pairedId: 'emerald-facet-atelier',
    specs: {
      primary: 'Metallic emerald-green & champagne-gold laminated outer sleeve',
      closure: 'Sliding inner angled white-leatherette presentation tray',
      finish: 'Mirror-gold band inlays & precision dual-compartment cradle',
    },
    badges: [
      { label: 'Board', value: '400g + Rigid', icon: 'board' },
      { label: 'Closure', value: 'Sleeve + Tray', icon: 'closure' },
      { label: 'Foil', value: 'Mirror Gold Band', icon: 'foil' },
      { label: 'Insert', value: 'Angled White', icon: 'insert' },
      { label: 'Wrap', value: 'Metallic Foil', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      'A high-impact retail shelf system combining reflective emerald and gold outer sleeves with a crisp white angled display plinth.',
    notes: [
      {
        quote:
          'Combines lightweight outer sleeve vibrancy with rigid tray protection.',
        author: 'Welmox Production',
        date: 'Retail Packaging',
      },
    ],
  },
  {
    id: 'porcelain-floral-tube',
    mode: 'boxes',
    name: 'Porcelain Floral Cylinder Tube',
    shortSpec: 'Rigid Cylinder',
    moq: 'MOQ 1,000 pcs',
    category: 'Cylindrical Tubes',
    collection: 'Porcelain Heritage',
    subtitle: 'Rolled-Edge Printed Round Hatbox',
    image: '/images/boxes/box-porcelain-tube.jpg',
    gallery: [
      '/images/boxes/box-porcelain-tube.jpg',
      '/images/bottles/bottle-porcelain-crown.jpg',
    ],
    pairedId: 'porcelain-crown-flacon',
    specs: {
      primary: 'Spiral-wound 1200 gsm paper tube with rolled metallic rims',
      closure: 'Seamless friction-fit telescoping cylindrical lid',
      finish: 'Embossed gold arched plaque & cobalt-blue porcelain motif print',
    },
    badges: [
      { label: 'Board', value: 'Wound Tube', icon: 'board' },
      { label: 'Closure', value: 'Friction Cap', icon: 'closure' },
      { label: 'Foil', value: 'Embossed Arch', icon: 'foil' },
      { label: 'Insert', value: 'Moulded Base', icon: 'insert' },
      { label: 'Wrap', value: 'Cobalt Print', icon: 'finish' },
      { label: 'Bulk', value: 'MOQ 1,000', icon: 'custom' },
    ],
    description:
      '360-degree cylindrical storytelling featuring cobalt-blue botanical art, navy rolled trim rings, and a raised brushed-gold central plaque.',
    notes: [
      {
        quote:
          'Round tubes stand out dramatically amidst rectangular shelf competition and mirror the curved bottle inside.',
        author: 'Safa Aromatics',
        date: 'Bestseller Tube',
      },
    ],
  },
];

export const DEFAULT_STORE: StoreState = {
  bottles: BOTTLES,
  boxes: BOXES,
  settings: DEFAULT_SETTINGS,
};

export const BOTTLE_CATEGORIES = [
  'All',
  'Heavy Flint',
  'Frosted & Coated',
  'Crystal & Heritage',
  'Bespoke Editions',
];

export const BOX_CATEGORIES = [
  'All',
  'Magnetic & Hinged',
  'Lift-Off & Drawer',
  'Shoulder & Angled',
  'Cylindrical Tubes',
];

export interface Venue {
  id: string;
  name: string;
  slug: string;
  district: District;
  cuisine: CuisineType;
  priceRange: PriceRange;
  isPremium: boolean;
  isNew: boolean;
  rating: number;
  reviewCount: number;
  address: string;
  lat: number;
  lng: number;
  shortDescription: string;
  description: string;
  openHours: string;
  phone?: string;
  website?: string;
  tags: string[];
  imageAlt: string;
  weekendCategories: WeekendCategory[];
}

export interface Ranking {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: RankingCategory;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  venues: RankingEntry[];
  icon: string;
}

export interface RankingEntry {
  position: number;
  venueId: string;
  comment: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  publishedAt: string;
  readingTime: number;
  imageAlt: string;
  isFeatured: boolean;
}

export type District =
  | 'Kazimierz'
  | 'Stare Miasto'
  | 'Podgórze'
  | 'Krowodrza'
  | 'Grzegórzki'
  | 'Zabłocie'
  | 'Nowa Huta';

export type CuisineType =
  | 'Włoska'
  | 'Polska'
  | 'Azjatycka'
  | 'Śródziemnomorska'
  | 'Fusion'
  | 'Kawiarnia'
  | 'Winiarnia'
  | 'Burger'
  | 'Pizza'
  | 'Sushi';

export type PriceRange = '€' | '€€' | '€€€' | '€€€€';

export type WeekendCategory =
  | 'Brunch'
  | 'Kolacja'
  | 'Koktajle'
  | 'Na wynos'
  | 'Ogródek'
  | 'Live Music';

export type RankingCategory =
  | 'pizza'
  | 'sushi'
  | 'burgery'
  | 'brunch'
  | 'fine-dining'
  | 'kawiarnie'
  | 'wino'
  | 'tasting-menu';

export type ArticleCategory =
  | 'Nowe otwarcia'
  | 'Ranking'
  | 'Wywiad'
  | 'Trendy'
  | 'Weekend';

export interface SeoProps {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
}

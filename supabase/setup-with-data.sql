create table if not exists public.cms_documents (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cms_documents_set_updated_at on public.cms_documents;
create trigger cms_documents_set_updated_at
before update on public.cms_documents
for each row
execute function public.set_updated_at();

alter table public.cms_documents enable row level security;

insert into storage.buckets (id, name, public)
values ('cms-uploads', 'cms-uploads', true)
on conflict (id) do update
set public = true;


insert into public.cms_documents (id, data) values ('articles', '[
  {
    "id": "1",
    "slug": "ramen-people-otwarcie-grzegorzki",
    "title": "Ramen People — najgorętszy ramen roku na Grzegórzkach",
    "excerpt": "Nowy lokal na Grzegórzkach serwuje wybitny, esencjonalny ramen i własnej produkcji makaron. Byliśmy na otwarciu.",
    "category": "Nowe otwarcia",
    "publishedAt": "2024-09-15",
    "readingTime": 7,
    "imageAlt": "Ekipa Ramen People przygotowująca gorący ramen w otwartej kuchni",
    "isFeatured": true,
    "image": ""
  },
  {
    "id": "2",
    "slug": "pinsa-dlaczego-lepsza-od-pizzy",
    "title": "Dlaczego pinsa jest zdrowsza od pizzy — i dlaczego to ważne",
    "excerpt": "Fermentacja, gluten, indeks glikemiczny — rozmawiamy z pizzerem z Nolio o nauce stojącej za ciastem neapolitańskim i pinsą.",
    "category": "Trendy",
    "publishedAt": "2024-08-28",
    "readingTime": 5,
    "imageAlt": "Ciasto w Nolio w trakcie ręcznego formowania na obsypanym mąką blacie",
    "isFeatured": false,
    "image": ""
  },
  {
    "id": "3",
    "slug": "przemyslaw-klima-wywiad-bottiglieria",
    "title": "Przemysław Klima: \"Polska kuchnia nie potrzebuje tłumaczenia\"",
    "excerpt": "Szef kuchni dwugwiazdkowej Bottiglieria 1881 o tym, czego nauczył się za granicą i dlaczego wrócił na krakowski Kazimierz.",
    "category": "Wywiad",
    "publishedAt": "2024-07-10",
    "readingTime": 12,
    "imageAlt": "Chef Przemysław Klima portret przy minimalistycznym stole z polnymi kwiatami",
    "isFeatured": true,
    "image": ""
  },
  {
    "id": "4",
    "slug": "weekend-kazimierz-kompletny-przewodnik",
    "title": "Kazimierz na weekend — od śniadania do ostatniego drinka",
    "excerpt": "Dwadzieścia cztery godziny w najpopularniejszej kulinarnej dzielnicy Krakowa.",
    "category": "Weekend",
    "publishedAt": "2024-06-20",
    "readingTime": 8,
    "imageAlt": "Ulica Józefa na Kazimierzu o poranku z widocznymi kawiarniami specialty",
    "isFeatured": false,
    "image": ""
  },
  {
    "id": "5",
    "slug": "wino-naturalne-trend-czy-styl-zycia",
    "title": "Wino naturalne: trend czy styl życia?",
    "excerpt": "Rozmawiamy z sommelierem restauracji Karakter o tym, czym jest wino naturalne i dlaczego Kraków je pokochał.",
    "category": "Trendy",
    "publishedAt": "2024-05-05",
    "readingTime": 6,
    "imageAlt": "Kieliszek pomarańczowego wina naturalnego podawany w klimatycznym wnętrzu",
    "isFeatured": false,
    "image": ""
  },
  {
    "id": "6",
    "slug": "zazie-bistro-francuski-klimat-kazimierz",
    "title": "Jak Zazie Bistro stało się najbardziej ukochanym lokalem Krakowa",
    "excerpt": "Historia francuskiego bistro na Kazimierzu, które od lat serwuje legendarne potrawy i zawsze tętni życiem.",
    "category": "Nowe otwarcia",
    "publishedAt": "2024-04-30",
    "readingTime": 5,
    "imageAlt": "Gwarny wieczór w Zazie Bistro z klasycznymi potrawami na drewnianych stołach",
    "isFeatured": false,
    "image": ""
  }
]'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('hero-slides', '[
  {
    "id": "1",
    "label": "AKTUALNOŚCI",
    "title": "Nowe otwarcia w Krakowie",
    "subtitle": "Śledź najświeższe lokale, które pojawiły się na kulinarnej mapie miasta",
    "ctaText": "Zobacz nowe lokale",
    "ctaHref": "/nowe-lokale",
    "image": "",
    "gradient": "linear-gradient(135deg, #2C1810 0%, #1A0F0A 100%)",
    "isActive": true
  },
  {
    "id": "2",
    "label": "RANKING",
    "title": "Top 10 restauracji 2024",
    "subtitle": "Wybraliśmy najlepsze miejsca na kulinarnej mapie Krakowa w tym roku",
    "ctaText": "Zobacz ranking",
    "ctaHref": "/rankingi",
    "image": "",
    "gradient": "linear-gradient(135deg, #1A1614 0%, #0D0B09 100%)",
    "isActive": true
  },
  {
    "id": "3",
    "label": "PREMIUM",
    "title": "Certyfikat Krakowskiej Gastronomii",
    "subtitle": "Poznaj restauracje wyróżnione naszym prestiżowym certyfikatem premium",
    "ctaText": "Odkryj Premium",
    "ctaHref": "/premium",
    "image": "",
    "gradient": "linear-gradient(135deg, #3D1A10 0%, #1A0A05 100%)",
    "isActive": true
  }
]
'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('pages', '{
  "strona-glowna": {
    "seo": {
      "title": "Krakowska Gastronomia — Przewodnik kulinarny",
      "description": "Najlepsze restauracje, kawiarnie i lokale Krakowa. Recenzje, rankingi i aktualności.",
      "image": ""
    },
    "sections": {
      "noweLocale": {
        "title": "Nowe Lokale",
        "subtitle": "Świeżo otwarte miejsca, które musisz odwiedzić",
        "count": 4
      },
      "premium": {
        "leftTitle": "Certyfikat\nPremium",
        "leftDescription": "Wyróżniamy miejsca, które łączą wyjątkową kuchnię z doskonałą obsługą.",
        "leftCta": "Poznaj certyfikat"
      },
      "weekend": {
        "title": "Na weekend w Krakowie",
        "subtitle": "Zainspiruj się naszymi propozycjami"
      },
      "rankingi": {
        "title": "Nasze rankingi"
      },
      "mapa": {
        "title": "Znajdź lokal na mapie",
        "subtitle": "Interaktywna mapa kulinarnego Krakowa",
        "buttonText": "Otwórz pełną mapę"
      }
    }
  },
  "nowe-lokale": {
    "seo": {
      "title": "Nowe Lokale — Krakowska Gastronomia",
      "description": "Świeżo otwarte restauracje i kawiarnie w Krakowie. Bądź na bieżąco z nowościami.",
      "image": ""
    },
    "hero": {
      "title": "Nowe Lokale",
      "subtitle": "Świeżo otwarte miejsca na kulinarnej mapie Krakowa"
    }
  },
  "premium": {
    "seo": {
      "title": "Premium — Krakowska Gastronomia",
      "description": "Restauracje z certyfikatem Premium. Najwyższy poziom kuchni i obsługi.",
      "image": ""
    },
    "hero": {
      "title": "Krakowskie\nPremium",
      "subtitle": "Certyfikowane miejsca wyjątkowej jakości",
      "stat1Label": "Lokali premium",
      "stat1Value": "24",
      "stat2Label": "Lat doświadczeń",
      "stat2Value": "15+",
      "stat3Label": "Zadowolonych gości",
      "stat3Value": "98%"
    },
    "intro": "Certyfikat Krakowskiej Gastronomii to gwarancja wyjątkowych doznań kulinarnych, doskonałej obsługi i niezapomnianej atmosfery.",
    "pricing": [
      {
        "name": "Standard",
        "price": "299 zł",
        "period": "/ miesiąc",
        "features": ["Profil lokalu", "Zdjęcia", "Menu online", "Mapa"],
        "isFeatured": false,
        "cta": "Wybierz plan"
      },
      {
        "name": "Premium",
        "price": "599 zł",
        "period": "/ miesiąc",
        "features": ["Wszystko w Standard", "Certyfikat Premium", "Priorytet w rankingach", "Artykuł recenzja"],
        "isFeatured": true,
        "cta": "Wybierz Premium"
      },
      {
        "name": "Elite",
        "price": "1299 zł",
        "period": "/ miesiąc",
        "features": ["Wszystko w Premium", "Sesja fotograficzna", "Social media", "Miesięczny raport"],
        "isFeatured": false,
        "cta": "Wybierz Elite"
      }
    ],
    "ctaTitle": "Dołącz do grona najlepszych",
    "ctaText": "Skontaktuj się z nami i dowiedz się jak zdobyć certyfikat Premium.",
    "ctaButton": "Skontaktuj się"
  },
  "weekend": {
    "seo": {
      "title": "Weekend w Krakowie — Krakowska Gastronomia",
      "description": "Co robić i gdzie jeść w Krakowie w weekend. Najlepsze propozycje na piątek, sobotę i niedzielę.",
      "image": ""
    },
    "hero": {
      "title": "Weekend w Krakowie",
      "subtitle": "Najlepsze miejsca na kulinarny wypoczynek"
    },
    "days": ["Piątek", "Sobota", "Niedziela"],
    "categories": [
      { "label": "Brunch", "emoji": "🥞" },
      { "label": "Kolacja", "emoji": "🍽️" },
      { "label": "Koktajle", "emoji": "🍸" },
      { "label": "Na wynos", "emoji": "📦" },
      { "label": "Ogródek", "emoji": "🌿" },
      { "label": "Live Music", "emoji": "🎵" }
    ]
  },
  "o-nas": {
    "seo": {
      "title": "O Nas — Krakowska Gastronomia",
      "description": "Niezależny przewodnik po kulinarnym Krakowie tworzony przez pasjonatów jedzenia.",
      "image": ""
    },
    "hero": {
      "title": "O Krakowskiej Gastronomii",
      "subtitle": "Niezależny głos kulinarnego Krakowa od 2009 roku",
      "quote": "Jedzenie to kultura, historia i wspólnota przy stole."
    },
    "stats": [
      { "value": "500+", "label": "Zrecenzowanych lokali" },
      { "value": "15", "label": "Lat na rynku" },
      { "value": "120k", "label": "Czytelników miesięcznie" },
      { "value": "8", "label": "Nagród branżowych" }
    ],
    "mission": {
      "quote": "Wierzymy, że dobre jedzenie zasługuje na dobre słowa.",
      "paragraph1": "Krakowska Gastronomia to niezależny przewodnik kulinarny, który od 2009 roku opisuje najlepsze miejsca w mieście. Nie przyjmujemy zapłaty za recenzje — każda wizyta jest anonimowa i sfinansowana z własnej kieszeni.",
      "paragraph2": "Nasz zespół tworzą dziennikarze, kucharze i miłośnicy gastronomii, którzy codziennie przemierzają ulice Krakowa w poszukiwaniu wyjątkowych smaków."
    },
    "team": [
      { "initial": "AK", "name": "Anna Kowalska", "role": "Redaktor Naczelny", "bio": "Dziennikarka kulinarna z 12-letnim stażem. Absolwentka paryskiej Le Cordon Bleu." },
      { "initial": "MN", "name": "Marek Nowak", "role": "Krytyk Kulinarny", "bio": "Były szef kuchni, od 8 lat pisze recenzje. Specjalizuje się w kuchni śródziemnomorskiej." },
      { "initial": "JW", "name": "Julia Wiśniewska", "role": "Fotograf Kulinarny", "bio": "Fotografuje polskie restauracje od 6 lat. Jej zdjęcia pojawiły się w Vogue Polska." },
      { "initial": "PZ", "name": "Piotr Zając", "role": "Sommelier", "bio": "Certyfikowany sommelier WSET Level 3. Ekspert od win naturalnych i biodynamicznych." }
    ],
    "cta": {
      "title": "Chcesz z nami współpracować?",
      "text": "Skontaktuj się z naszym zespołem i dowiedz się jak promować swój lokal.",
      "button": "Napisz do nas"
    }
  },
  "wspolpraca": {
    "seo": {
      "title": "Współpraca — Krakowska Gastronomia",
      "description": "Promuj swój lokal w największym krakowskim przewodniku kulinarnym.",
      "image": ""
    },
    "hero": {
      "title": "Współpraca",
      "subtitle": "Dotrzyj do dziesiątek tysięcy krakowskich smakoszy"
    },
    "stats": [
      { "value": "120k", "label": "Czytelników miesięcznie" },
      { "value": "85k", "label": "Obserwujących w social media" },
      { "value": "500+", "label": "Lokali w bazie" },
      { "value": "4.8", "label": "Średnia ocena lokali" }
    ],
    "benefits": [
      { "emoji": "📍", "title": "Widoczność lokalna", "text": "Twój lokal pojawia się na mapie i w wynikach wyszukiwania dla Krakowa." },
      { "emoji": "⭐", "title": "Certyfikat Premium", "text": "Wyróżnienie certyfikatem, które buduje zaufanie gości." },
      { "emoji": "📰", "title": "Artykuł recenzja", "text": "Profesjonalna recenzja napisana przez naszych krytyków kulinarnych." },
      { "emoji": "📊", "title": "Rankingi", "text": "Obecność w naszych tematycznych rankingach restauracji." }
    ],
    "contact": {
      "email": "wspolpraca@krakowskagastronomia.pl",
      "instagram": "@krakowskagastronomia"
    },
    "packages": ["Podstawowy", "Premium", "Elite", "Indywidualny"]
  },
  "nawigacja": {
    "navItems": [
      { "label": "Nowe Lokale", "href": "/nowe-lokale", "isActive": true },
      { "label": "Rankingi", "href": "/rankingi", "isActive": true },
      { "label": "Premium", "href": "/premium", "isActive": true },
      { "label": "Weekend", "href": "/weekend", "isActive": true },
      { "label": "Artykuły", "href": "/artykuly", "isActive": true },
      { "label": "O Nas", "href": "/o-nas", "isActive": true }
    ],
    "ctaText": "Promuj swój lokal",
    "ctaHref": "/wspolpraca"
  }
}
'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('rankings', '[
  {
    "id": "1",
    "slug": "najlepsza-pizza-krakow-2024",
    "title": "10 najlepszych pizzerii w Krakowie 2024",
    "subtitle": "Od neapolitańskiej po rzymską — gdzie w Krakowie zjeść naprawdę wybitną pizzę?",
    "category": "pizza",
    "publishedAt": "2024-03-15",
    "updatedAt": "2024-09-01",
    "excerpt": "Kraków przeżywa prawdziwy boom na pizzę. Sprawdziliśmy kilkadziesiąt lokali. Oto absolutni zwycięzcy.",
    "icon": "🍕",
    "venues": [
      {
        "position": 1,
        "venueId": "3",
        "comment": "Nolio to klasa sama dla siebie."
      },
      {
        "position": 2,
        "venueId": "1",
        "comment": "Fiorentina serwuje wykwintną pizzę z pieca."
      },
      {
        "position": 3,
        "venueId": "12",
        "comment": "Mazi zaskakuje świetnymi greckimi plackami."
      },
      {
        "position": 4,
        "venueId": "4",
        "comment": "Zazie Bistro serwuje genialne tarty flambée."
      },
      {
        "position": 5,
        "venueId": "8",
        "comment": "Szara Gęś proponuje pizzę w polskim stylu."
      }
    ]
  },
  {
    "id": "2",
    "slug": "sushi-krakow-ranking",
    "title": "Najlepsza kuchnia japońska i azjatycka w Krakowie 2024",
    "subtitle": "Weryfikujemy krakowskie lokale azjatyckie.",
    "category": "sushi",
    "publishedAt": "2024-05-20",
    "updatedAt": "2024-08-15",
    "excerpt": "Rynek kuchni azjatyckiej w Krakowie dynamicznie rośnie.",
    "icon": "🍣",
    "venues": [
      {
        "position": 1,
        "venueId": "11",
        "comment": "Ramen People serwuje bezapelacyjnie najlepszy ramen."
      },
      {
        "position": 2,
        "venueId": "2",
        "comment": "Bottiglieria 1881 wykorzystuje japońskie techniki."
      },
      {
        "position": 3,
        "venueId": "5",
        "comment": "Karakter serwuje niesamowitą grasicę."
      },
      {
        "position": 4,
        "venueId": "9",
        "comment": "Albertina oferuje wybitne surowe ryby."
      },
      {
        "position": 5,
        "venueId": "6",
        "comment": "Euskadi serwuje surowe ryby w stylu tapas."
      }
    ]
  },
  {
    "id": "3",
    "slug": "najlepsze-brunche-krakow",
    "title": "Najlepsze brunche w Krakowie — top 8 miejsc",
    "subtitle": "Leniwa niedziela, dobra kawa i obfity talerz.",
    "category": "brunch",
    "publishedAt": "2024-02-10",
    "updatedAt": "2024-07-20",
    "excerpt": "Sprawdziliśmy, gdzie w Krakowie brunch jest naprawdę wart późnego wstania z łóżka.",
    "icon": "🥞",
    "venues": [
      {
        "position": 1,
        "venueId": "7",
        "comment": "Karma Specialty Coffee to ikona krakowskiego brunchu."
      },
      {
        "position": 2,
        "venueId": "10",
        "comment": "Trelkovsky Coffee kusi cichym ogródkiem."
      },
      {
        "position": 3,
        "venueId": "3",
        "comment": "Nolio w weekendy serwuje włoskie brunche."
      },
      {
        "position": 4,
        "venueId": "4",
        "comment": "Zazie Bistro to legendarne francuskie śniadania."
      },
      {
        "position": 5,
        "venueId": "12",
        "comment": "Mazi proponuje śródziemnomorski brunch."
      }
    ]
  },
  {
    "id": "4",
    "slug": "fine-dining-krakow",
    "title": "Fine dining w Krakowie — 5 restauracji na wyjątkową kolację",
    "subtitle": "Kiedy zwykłe wyjście to za mało.",
    "category": "fine-dining",
    "publishedAt": "2024-01-08",
    "updatedAt": "2024-10-01",
    "excerpt": "Fine dining to sztuka i opowieść na talerzu.",
    "icon": "🥂",
    "venues": [
      {
        "position": 1,
        "venueId": "2",
        "comment": "Bottiglieria 1881 to jedyna dwugwiazdkowa restauracja Michelin."
      },
      {
        "position": 2,
        "venueId": "9",
        "comment": "Albertina uwodzi wyśmienitą enoteką."
      },
      {
        "position": 3,
        "venueId": "1",
        "comment": "Fiorentina to jedno z najpiękniejszych miejsc."
      },
      {
        "position": 4,
        "venueId": "5",
        "comment": "Karakter serwuje odważne, kreatywne dania."
      },
      {
        "position": 5,
        "venueId": "8",
        "comment": "Szara Gęś łączy polską tradycję z nowoczesną formą."
      }
    ]
  },
  {
    "id": "5",
    "slug": "kawiarnie-specialty-coffee-krakow",
    "title": "Najlepsze kawiarnie specialty w Krakowie",
    "subtitle": "Dla tych, którzy wiedzą, że kawa to coś więcej niż napój.",
    "category": "kawiarnie",
    "publishedAt": "2024-04-05",
    "updatedAt": "2024-09-10",
    "excerpt": "Kraków ma wspaniałą scenę kawy specialty.",
    "icon": "☕",
    "venues": [
      {
        "position": 1,
        "venueId": "7",
        "comment": "Karma to pionier specialty w Krakowie."
      },
      {
        "position": 2,
        "venueId": "10",
        "comment": "Trelkovsky Coffee na Podgórzu serwuje doskonałe dripy."
      },
      {
        "position": 3,
        "venueId": "3",
        "comment": "Nolio parzy wybitne włoskie espresso."
      },
      {
        "position": 4,
        "venueId": "4",
        "comment": "Zazie Bistro serwuje klasyczną kawę."
      },
      {
        "position": 5,
        "venueId": "6",
        "comment": "Euskadi serwuje autentyczne cafe cortado."
      }
    ]
  },
  {
    "id": "6",
    "slug": "wino-naturalne-krakow",
    "title": "Gdzie pić wino naturalne w Krakowie",
    "subtitle": "Orange wine, pét-nat, biodynamika.",
    "category": "wino",
    "publishedAt": "2024-06-12",
    "updatedAt": "2024-10-05",
    "excerpt": "Wina naturalne na dobre zagościły w sercach krakowian.",
    "icon": "🍷",
    "venues": [
      {
        "position": 1,
        "venueId": "5",
        "comment": "Karakter ma jedną z największych selekcji win naturalnych."
      },
      {
        "position": 2,
        "venueId": "2",
        "comment": "Bottiglieria 1881 oferuje perfekcyjny pairing."
      },
      {
        "position": 3,
        "venueId": "4",
        "comment": "Zazie Bistro to doskonała selekcja win z małych winnic."
      },
      {
        "position": 4,
        "venueId": "9",
        "comment": "Albertina posiada zautomatyzowaną enotekę."
      },
      {
        "position": 5,
        "venueId": "6",
        "comment": "Euskadi proponuje niszowe wina baskijskie."
      }
    ]
  },
  {
    "id": "7",
    "slug": "burgery-krakow-ranking",
    "title": "Najlepsze burgery i street food w Krakowie 2024",
    "subtitle": "Tapas, bao, ramen i burgery.",
    "category": "burgery",
    "publishedAt": "2024-07-01",
    "updatedAt": "2024-09-20",
    "excerpt": "Casual dining i street food w Krakowie osiągają wyżyny kulinarne.",
    "icon": "🍔",
    "venues": [
      {
        "position": 1,
        "venueId": "11",
        "comment": "Ramen People wyznacza trendy w casual street foodzie."
      },
      {
        "position": 2,
        "venueId": "5",
        "comment": "Karakter serwuje unikalne burgery z koniny."
      },
      {
        "position": 3,
        "venueId": "6",
        "comment": "Euskadi to małe, gwarne baskijskie tapas."
      },
      {
        "position": 4,
        "venueId": "12",
        "comment": "Mazi proponuje doskonały grecki street food."
      },
      {
        "position": 5,
        "venueId": "7",
        "comment": "Karma Specialty Coffee serwuje wybitne kanapki."
      }
    ]
  },
  {
    "id": "8",
    "slug": "menu-degustacyjne-krakow",
    "title": "Tasting Menu w Krakowie",
    "subtitle": "Kilka godzin, wiele dań i jedna spójna historia szefa kuchni.",
    "category": "tasting-menu",
    "publishedAt": "2024-08-15",
    "updatedAt": "2024-10-10",
    "excerpt": "Menu degustacyjne to wielodaniowy spektakl kulinarny.",
    "icon": "✨",
    "venues": [
      {
        "position": 1,
        "venueId": "2",
        "comment": "Bottiglieria 1881: wybitny spektakl kulinarny."
      },
      {
        "position": 2,
        "venueId": "9",
        "comment": "Albertina oferuje autorskie menu degustacyjne."
      },
      {
        "position": 3,
        "venueId": "1",
        "comment": "Fiorentina proponuje wyjątkową podróż przez polskie smaki."
      },
      {
        "position": 4,
        "venueId": "5",
        "comment": "Karakter serwuje bezkompromisowe menu degustacyjne."
      },
      {
        "position": 5,
        "venueId": "6",
        "comment": "Euskadi oferuje unikalną opcję menu degustacyjnego."
      }
    ]
  }
]'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('settings', '{
  "siteName": "Krakowska Gastronomia",
  "siteDescription": "Przewodnik po najlepszych restauracjach, kawiarniach i lokalach Krakowa. Recenzje, rankingi i aktualności.",
  "siteUrl": "https://krakowskagastronomia.pl",
  "defaultImage": "",
  "instagram": "https://instagram.com/krakowskagastronomia",
  "facebook": "https://facebook.com/krakowskagastronomia",
  "footerText": "Niezależny przewodnik po kulinarnym Krakowie. Recenzje, rankingi i aktualności od lokalnych ekspertów.",
  "footerLinks": [
    { "label": "O nas", "href": "/o-nas" },
    { "label": "Współpraca", "href": "/wspolpraca" },
    { "label": "Polityka prywatności", "href": "/polityka-prywatnosci" }
  ],
  "newsletterTitle": "Bądź na bieżąco",
  "newsletterText": "Cotygodniowe zestawienie najciekawszych otwarć i recenzji prosto na Twój e-mail.",
  "newsletterButtonText": "Zapisz się",
  "copyright": "© 2024 Krakowska Gastronomia. Wszystkie prawa zastrzeżone."
}
'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('users', '{
  "hash": "$2b$10$TSPoaLzDphfQvLx7B3/50O1pLPCVdG3A8B2fcPy4XscyxUYgcu1W6"
}'::jsonb) on conflict (id) do update set data = excluded.data;
insert into public.cms_documents (id, data) values ('venues', '[
  {
    "id": "1",
    "name": "Fiorentina",
    "slug": "fiorentina",
    "district": "Stare Miasto",
    "cuisine": "Polska",
    "priceRange": "€€€€",
    "isPremium": true,
    "isNew": false,
    "rating": 4.8,
    "reviewCount": 650,
    "address": "ul. Grodzka 63, Stare Miasto",
    "lat": 50.0558,
    "lng": 19.9382,
    "shortDescription": "Nowoczesna kuchnia polska inspirowana tradycją Włoch. Rekomendacja przewodnika Michelin.",
    "description": "Fiorentina mieści się w zabytkowej kamienicy przy najstarszej ulicy Krakowa.",
    "openHours": "Wt–Nd 12:00–23:00",
    "phone": "+48 12 426 36 24",
    "tags": [
      "Michelin",
      "Bistecca",
      "Wino",
      "Elegancja"
    ],
    "imageAlt": "Eleganckie historyczne wnętrza Fiorentiny z ceglanymi ścianami i stołami premium",
    "weekendCategories": [
      "Kolacja",
      "Koktajle"
    ],
    "image": ""
  },
  {
    "id": "2",
    "name": "Bottiglieria 1881",
    "slug": "bottiglieria-1881",
    "district": "Kazimierz",
    "cuisine": "Polska",
    "priceRange": "€€€€",
    "isPremium": true,
    "isNew": false,
    "rating": 4.9,
    "reviewCount": 480,
    "address": "ul. Bocheńska 5, Kazimierz",
    "lat": 50.0485,
    "lng": 19.9443,
    "shortDescription": "Pierwsza dwugwiazdkowa restauracja Michelin w Polsce. Tasting menu inspirowane naturą.",
    "description": "Bottiglieria 1881 to absolutny szczyt polskiej sceny fine diningowej.",
    "openHours": "Śr–So 18:00–23:00",
    "phone": "+48 660 661 111",
    "tags": [
      "Tasting Menu",
      "Michelin 2*",
      "Wino",
      "Prestiż"
    ],
    "imageAlt": "Kameralna sala Bottiglieria 1881 z widokiem na otwartą kuchnię",
    "weekendCategories": [
      "Kolacja"
    ],
    "image": ""
  },
  {
    "id": "3",
    "name": "Nolio",
    "slug": "nolio",
    "district": "Kazimierz",
    "cuisine": "Włoska",
    "priceRange": "€€",
    "isPremium": true,
    "isNew": false,
    "rating": 4.7,
    "reviewCount": 2450,
    "address": "ul. Krakowska 27, Kazimierz",
    "lat": 50.0494,
    "lng": 19.9427,
    "shortDescription": "Autentyczna włoska kuchnia z certyfikatem AVPN. Prawdziwa pizza neapolitańska i makaron.",
    "description": "Nolio to krakowska ambasada Neapolu.",
    "openHours": "Pon–Nd 12:00–22:00",
    "phone": "+48 12 346 24 28",
    "tags": [
      "AVPN Pizza",
      "Makaron",
      "Włochy",
      "Kazimierz"
    ],
    "imageAlt": "Świeża pizza neapolitańska z bufalą i bazylią prosto z pieca w Nolio",
    "weekendCategories": [
      "Kolacja",
      "Brunch"
    ],
    "image": ""
  },
  {
    "id": "4",
    "name": "Zazie Bistro",
    "slug": "zazie-bistro",
    "district": "Kazimierz",
    "cuisine": "Fusion",
    "priceRange": "€€",
    "isPremium": false,
    "isNew": false,
    "rating": 4.6,
    "reviewCount": 1850,
    "address": "ul. Józefa 34, Kazimierz",
    "lat": 50.0503,
    "lng": 19.9455,
    "shortDescription": "Kultowe francuskie bistro w sercu Kazimierza. Michelin Bib Gourmand.",
    "description": "Zazie Bistro od lat uwodzi krakowian niezmiennie pysznym konfitowanym udem kaczki.",
    "openHours": "Pon–Nd 12:00–22:00",
    "phone": "+48 12 430 65 30",
    "tags": [
      "Bib Gourmand",
      "Kaczka",
      "Francuska",
      "Swobodna"
    ],
    "imageAlt": "Przytulne wnętrza Zazie Bistro z klimatyczną cegłą i kieliszkami wina",
    "weekendCategories": [
      "Brunch",
      "Kolacja"
    ],
    "image": ""
  },
  {
    "id": "5",
    "name": "Karakter",
    "slug": "karakter",
    "district": "Kazimierz",
    "cuisine": "Fusion",
    "priceRange": "€€",
    "isPremium": false,
    "isNew": true,
    "rating": 4.7,
    "reviewCount": 980,
    "address": "ul. Brzozowa 17, Kazimierz",
    "lat": 50.0519,
    "lng": 19.9468,
    "shortDescription": "Odważna kuchnia skupiona wokół mięs, podrobów i ryb. Świetne wina i luźny klimat.",
    "description": "Karakter słynie z bezkompromisowości.",
    "openHours": "Wt–Nd 13:00–23:00",
    "phone": "+48 12 430 65 30",
    "tags": [
      "Podroby",
      "Steki",
      "Wino Naturalne",
      "Nowość"
    ],
    "imageAlt": "Talerz z kreatywnie podanym szpikiem kostnym w Karakterze",
    "weekendCategories": [
      "Kolacja",
      "Koktajle"
    ],
    "image": ""
  },
  {
    "id": "6",
    "name": "Euskadi",
    "slug": "euskadi",
    "district": "Podgórze",
    "cuisine": "Śródziemnomorska",
    "priceRange": "€€€",
    "isPremium": false,
    "isNew": true,
    "rating": 4.8,
    "reviewCount": 410,
    "address": "ul. Brodzińskiego 4, Podgórze",
    "lat": 50.0445,
    "lng": 19.9412,
    "shortDescription": "Baskijskie tapas (pintxos) w kameralnej przestrzeni Podgórza.",
    "description": "Euskadi to miniaturowy bar tapas przeniesiony wprost z San Sebastián.",
    "openHours": "Wt–So 16:00–22:00",
    "tags": [
      "Pintxos",
      "Owoce Morza",
      "Hiszpania",
      "Bib Gourmand"
    ],
    "imageAlt": "Baskijskie przekąski tapas serwowane na ladzie w barze Euskadi",
    "weekendCategories": [
      "Kolacja",
      "Koktajle"
    ],
    "image": ""
  },
  {
    "id": "7",
    "name": "Karma Specialty Coffee",
    "slug": "karma-specialty-coffee",
    "district": "Krowodrza",
    "cuisine": "Kawiarnia",
    "priceRange": "€",
    "isPremium": false,
    "isNew": false,
    "rating": 4.7,
    "reviewCount": 1250,
    "address": "ul. Krupnicza 12, Krowodrza",
    "lat": 50.0635,
    "lng": 19.9298,
    "shortDescription": "Pionierzy kawy specialty i własna palarnia w Krakowie. Wegetariańskie jedzenie.",
    "description": "Karma to jedna z pierwszych kawiarni specialty w Polsce.",
    "openHours": "Pon–Nd 08:00–19:00",
    "phone": "+48 12 422 13 55",
    "tags": [
      "Kawa Specialty",
      "Palarnia",
      "Wegańskie",
      "Śniadanie"
    ],
    "imageAlt": "Parzona czarna kawa drip i wegańskie ciasto na stoliku w Karmie",
    "weekendCategories": [
      "Brunch",
      "Na wynos"
    ],
    "image": ""
  },
  {
    "id": "8",
    "name": "Szara Gęś",
    "slug": "szara-ges",
    "district": "Stare Miasto",
    "cuisine": "Polska",
    "priceRange": "€€€",
    "isPremium": false,
    "isNew": false,
    "rating": 4.5,
    "reviewCount": 1670,
    "address": "Rynek Główny 17, Stare Miasto",
    "lat": 50.0614,
    "lng": 19.937,
    "shortDescription": "Polska kuchnia w eleganckim wydaniu z malowniczym widokiem na Sukiennice.",
    "description": "Szara Gęś kusi prestiżową lokalizacją w zabytkowej Kamienicy Hetmańskiej.",
    "openHours": "Pon–Nd 12:00–23:00",
    "phone": "+48 12 618 91 70",
    "tags": [
      "Rynek Główny",
      "Desery",
      "Drób",
      "Elegancja"
    ],
    "imageAlt": "Słynny deser Szara Gęś serwowany na gnieździe z waty cukrowej",
    "weekendCategories": [
      "Brunch",
      "Kolacja",
      "Live Music"
    ],
    "image": ""
  },
  {
    "id": "9",
    "name": "Albertina Fine Dining & Wine",
    "slug": "albertina",
    "district": "Stare Miasto",
    "cuisine": "Polska",
    "priceRange": "€€€€",
    "isPremium": true,
    "isNew": false,
    "rating": 4.8,
    "reviewCount": 520,
    "address": "ul. Dominikańska 3, Stare Miasto",
    "lat": 50.0592,
    "lng": 19.9392,
    "shortDescription": "Luksusowy fine dining, owoce morza ze świeżego homararium i wybitna karta win.",
    "description": "Albertina to synonim elegancji.",
    "openHours": "Wt–So 13:00–23:00",
    "phone": "+48 12 346 13 46",
    "tags": [
      "Homararium",
      "Owoce morza",
      "Enoteka",
      "Fine Dining"
    ],
    "imageAlt": "Nowoczesna i luksusowa piwnica Albertiny z rzędami butelek wina premium",
    "weekendCategories": [
      "Kolacja",
      "Koktajle"
    ],
    "image": ""
  },
  {
    "id": "10",
    "name": "Trelkovsky Coffee",
    "slug": "trelkovsky",
    "district": "Podgórze",
    "cuisine": "Kawiarnia",
    "priceRange": "€",
    "isPremium": false,
    "isNew": false,
    "rating": 4.8,
    "reviewCount": 620,
    "address": "ul. Piwna 21, Podgórze",
    "lat": 50.0456,
    "lng": 19.9532,
    "shortDescription": "Przytulna kawiarnia specialty na Podgórzu, świetne ciasta i spokojny klimat.",
    "description": "Trelkovsky to oaza spokoju tuż obok placu Bohaterów Getta.",
    "openHours": "Pon–Nd 09:00–20:00",
    "tags": [
      "Kawa specialty",
      "Ciasta",
      "Ogródek",
      "Podgórze"
    ],
    "imageAlt": "Jasne wnętrza kawiarni Trelkovsky z filiżanką cappuccino",
    "weekendCategories": [
      "Brunch",
      "Ogródek",
      "Na wynos"
    ],
    "image": ""
  },
  {
    "id": "11",
    "name": "Ramen People",
    "slug": "ramen-people",
    "district": "Grzegórzki",
    "cuisine": "Azjatycka",
    "priceRange": "€€",
    "isPremium": false,
    "isNew": true,
    "rating": 4.7,
    "reviewCount": 1890,
    "address": "ul. Grzegórzecka 10, Grzegórzki",
    "lat": 50.0589,
    "lng": 19.9492,
    "shortDescription": "Najpopularniejszy ramen w Krakowie — głębokie wywary i własny makaron.",
    "description": "Ramen People to miejsce, które zrewolucjonizowało krakowskie podejście do japońskiej zupy.",
    "openHours": "Pon–Nd 12:00–21:00",
    "phone": "+48 12 432 10 98",
    "tags": [
      "Ramen",
      "Kuchnia Japońska",
      "Grzegórzki",
      "Wegańskie"
    ],
    "imageAlt": "Miska gorącego ramenu z jajkiem ajitsuke w Ramen People",
    "weekendCategories": [
      "Kolacja",
      "Na wynos"
    ],
    "image": ""
  },
  {
    "id": "12",
    "name": "Mazi",
    "slug": "mazi",
    "district": "Zabłocie",
    "cuisine": "Śródziemnomorska",
    "priceRange": "€€",
    "isPremium": false,
    "isNew": true,
    "rating": 4.6,
    "reviewCount": 140,
    "address": "ul. Romanowicza 5, Zabłocie",
    "lat": 50.046,
    "lng": 19.9515,
    "shortDescription": "Grecka restauracja i delikatesy na Zabłociu. Świeże meze i oliwa prosto z Grecji.",
    "description": "Mazi przenosi smaki słonecznej Grecji do industrialnego Zabłocia.",
    "openHours": "Wt–Nd 12:00–22:00",
    "phone": "+48 12 999 88 77",
    "tags": [
      "Grecka",
      "Meze",
      "Zabłocie",
      "Nowość"
    ],
    "imageAlt": "Stół zastawiony greckimi przystawkami meze w restauracji Mazi",
    "weekendCategories": [
      "Brunch",
      "Kolacja",
      "Ogródek"
    ],
    "image": ""
  }
]'::jsonb) on conflict (id) do update set data = excluded.data;

# Pravidla projektu

Platí pro každého, kdo web upravuje.

## Projekt

Vícestránkový prezentační web Katky Bílikové, koučky a HR partnerky. Čistě statický frontend bez backendu,
hostovaný na GitHub Pages. Technologie: Astro, TypeScript ve strict režimu a standardní CSS.

## Příkazy

| Příkaz            | Účel                                      |
| ----------------- | ----------------------------------------- |
| `npm install`     | instalace závislostí                      |
| `npm run dev`     | vývojový server na http://localhost:4321  |
| `npm run check`   | kontrola typů                             |
| `npm run build`   | kontrola typů a build do `dist/`          |
| `npm run preview` | náhled hotového buildu                    |

Před každým commitem musí projít `npm run build`.

## Zásady

- Pište čistý, čitelný a dlouhodobě udržovatelný kód. Držte se DRY, KISS, YAGNI, SRP a Separation of Concerns.
- Používejte Vertical Slice Architecture: kód patří k funkčnímu celku, ne k technické vrstvě.
- Komponenty, styly, typy, data a logiku jednoho celku držte pohromadě.
- Preferujte lokální řešení uvnitř celku. Do `shared` přesouvejte až to, co skutečně používají alespoň dva celky.
- Minimalizujte závislosti mezi celky i externí závislosti. Nepřidávejte balíček na něco, co zvládne HTML nebo CSS.
- Nevytvářejte duplicitní ani mrtvý kód a zbytečné abstrakce.
- Dodržujte responzivitu, přístupnost (WCAG 2.1 AA), SEO a výkon.

## Architektura

```
src/
├── pages/        Routing. Stránka jen skládá sekce a nastavuje titulek a popis.
├── features/     Vertikální řezy
│   ├── home/          úvodní stránka
│   ├── companies/     Pro firmy (cílové skupiny, jóga, časté otázky)
│   ├── services/      čtyři služby pro firmy: data, karty, detail
│   ├── individuals/   Pro jednotlivce
│   ├── about/         O mně
│   ├── testimonials/  reference a jejich karty
│   ├── contact/       kontakt, formulář, rezervace
│   └── privacy/       ochrana osobních údajů
├── shared/
│   ├── components/    prvky použité ve více celcích
│   ├── config/        údaje o webu (`site.ts`) a adresy s navigací (`routes.ts`)
│   ├── i18n/          typy a určení jazyka stránky
│   ├── layouts/       kostra stránky a SEO
│   ├── seo/           strukturovaná data (schema.org) pro vyhledávače
│   ├── styles/        designové tokeny a globální styly
│   ├── utils/         malé čisté funkce
│   └── types.ts       typy společné více celkům
├── assets/photos/     zdrojové fotky, optimalizuje je Astro
└── middleware.ts      pevné mezery za jednopísmennými předložkami v celém HTML
```

Směr závislostí je `pages → features → shared`. Celek nikdy neimportuje z jiného celku a `shared` nikdy
neimportuje z `features`. Když stránka potřebuje obsah dvou celků, složí je sama v `pages`.

## Konvence

- **Jazyk:** kód a názvy souborů anglicky, texty webu, URL a komentáře česky.
- **Názvy:** komponenty `PascalCase.astro`, ostatní soubory `kebab-case.ts`. Data celku jsou v `data.ts`, typy v `types.ts`.
- **Importy:** mezi složkami přes aliasy `@features`, `@shared`, `@assets`, uvnitř celku relativně.
- **Odkazy:** interní adresy vždy z `@shared/config/routes`. Web může běžet v podadresáři, proto nepište `/cesta/` napevno.
- **Jazyky:** čeština je výchozí, angličtina je v `/en/`. Stránky v `pages/en/` jen vykreslí českou stránku, texty obou jazyků
  jsou vedle sebe v `texts.ts` dané oblasti (stránky mají `pages/_texts.ts`, sdílené části `shared/i18n/texts.ts`), seznamy v `data.ts`.
  Komponenta si vezme `const t = texts.hero[locale]` a v šabloně píše `{t.title}`, nikdy podmínku podle jazyka. Každou změnu textu udělejte v obou jazycích.
- **Obsah:** opakující se obsah (seznamy, karty) patří do `data.ts`, jednorázový text přímo do komponenty.
- **Zástupné údaje:** co chybí, zůstává v hranatých závorkách. Nic si nevymýšlejte.
- **SEO:** nová stránka potřebuje vlastní titulek a popis v `pages/_texts.ts`. Do strukturovaných dat a `llms.txt` patří jen údaje,
  které jsou i na webu, zástupné texty se vynechávají samy (`isComplete`).
- **Obrázky:** přes `<Image>` z `astro:assets`, s výstižným `alt`. Fotka v úvodu stránky má `priority`.
- **Skripty:** jen když nestačí HTML a CSS.

## Design

- Všechny barvy, písma, velikosti a zaoblení jsou v `src/shared/styles/tokens.css`. Žádné hex hodnoty v komponentách.
- Barevné prostředí určuje atribut `data-tone` (`white`, `mist`, `mint`, `forest`), který nastaví i čitelné barvy textu.
- **Žlutá (`lime`) a červená (`berry`) jsou jen akcenty:** tlačítka, lístky, čísla kroků, uvozovky. Nikdy plocha celé sekce.
- Hlavní motiv je list: dva ostré a dva zaoblené rohy. Pro fotky a tvary používejte třídu `leaf-shape`.
- Styly pište do `<style>` v komponentě. Do `global.css` patří jen základ a sdílené rozvržení.
- Zlomy: 37.5rem (mobil), 60rem (tablet), 79rem (navigace).

## Nasazení

Push do větve `main` spustí `.github/workflows/deploy.yml`. Adresu webu a podadresář doplní GitHub Pages samy.
Před spuštěním vyplňte `src/shared/config/site.ts` a nastavte `isDraft: false`, jinak web zůstane skrytý
před vyhledávači.

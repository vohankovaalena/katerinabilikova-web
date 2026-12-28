# Web Katky Bílikové

Statický web v Astru pro GitHub Pages.

```sh
npm install
npm run dev
```

Web běží na http://localhost:4321. Potřebujete Node.js 22.23.4 nebo novější.

## Kde co upravit

- **Kontaktní údaje, kalendář, LinkedIn, IČ:** `src/shared/config/site.ts`
- **Služby pro firmy:** texty v `src/features/services/content-cs.ts` a `content-en.ts`, fotky v `data.ts` tamtéž
- **Ochrana osobních údajů:** `src/features/privacy/data.ts`
- **Reference:** `src/features/testimonials/data.ts`
- **Barvy a písma:** `src/shared/styles/tokens.css`

## Nasazení na GitHub Pages

1. V repozitáři otevřete Settings → Pages a jako Source zvolte GitHub Actions.
2. Pushněte větev `main`. Web se sestaví a nasadí sám.

Architektura a pravidla projektu jsou v [CONTRIBUTING.md](CONTRIBUTING.md).

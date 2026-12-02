# kasperbuch – CV og portfolio

En statisk hjemmeside i HTML, CSS og JavaScript. Den kræver ingen installation, intet build-trin og ingen database, og den hostes gratis på GitHub Pages.

## Mappestruktur

```
index.html                  Selve siden: om mig, erfaring, uddannelse, kontakt
assets/css/style.css        Design: farver, skrifter, layout
assets/js/portfolio-data.js PORTFOLIO-PROJEKTERNE – det er her, I tilføjer nye
assets/js/main.js           Viser portfolioen og styrer filterknapperne
assets/img/                 Portrætfoto, favicon og evt. egne projektbilleder
assets/fonts/               Skrifttyper (ligger lokalt, så siden ikke kalder Google)
.nojekyll                   Fortæller GitHub Pages, at siden skal vises som den er
```

## Se siden lokalt i VS Code

1. Åbn mappen i VS Code (File → Open Folder).
2. Installér udvidelsen **Live Server** (af Ritwick Dey).
3. Højreklik på `index.html` → **Open with Live Server**. Siden åbner i browseren og opdaterer sig selv, når I gemmer.

## Tilføj et nyt portfolio-projekt

Åbn `assets/js/portfolio-data.js`, kopiér en af blokkene mellem `{` og `},`, og ret teksterne. Forklaringen af felterne står øverst i filen. Hvis I vil bruge et eget billede, så læg det i `assets/img/` og skriv fx `billede: "assets/img/mit-projekt.jpg"`. Brug gerne billeder i 16:9-format, ca. 1200 px brede.

## Første gang: læg siden på GitHub

1. Opret et nyt **public** repository på github.com, fx `kasper-site`. Lad det være tomt (ingen README).
2. I VS Code: åbn mappen, gå til **Source Control** (Ctrl+Shift+G), klik **Initialize Repository**, skriv en besked som "Første version" og klik **Commit**.
3. Klik **Publish Branch** og vælg det repository, I lige har oprettet (eller følg kommandoerne GitHub viser).
4. På GitHub: **Settings → Pages**. Under *Build and deployment* vælg **Deploy from a branch**, branch `main`, mappe `/ (root)`, og klik **Save**.
5. Efter et minut eller to ligger siden på `https://BRUGERNAVN.github.io/kasper-site/`.

Herefter gælder: ret i VS Code → Commit → Sync/Push, så er siden opdateret efter et minut.

## Eget domæne

1. **Settings → Pages → Custom domain**: skriv domænet (fx `kasperbuch.dk`) og klik **Save**. GitHub opretter selv en fil, der hedder `CNAME`, i repoet.
2. Hos domæneudbyderen, under DNS-indstillinger:
   - Fire **A-records** for `@` (selve domænet):
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - En **CNAME-record** for `www` → `BRUGERNAVN.github.io`
   - Slet eventuelle eksisterende A-records for `@`, som peger på udbyderens egen parkeringsside.
3. Vent til DNS er slået igennem (typisk 15 minutter til et par timer). Sæt derefter flueben i **Enforce HTTPS** under Settings → Pages.
4. Anbefalet: verificér domænet under GitHub → dit profilbillede → **Settings → Pages**, så andre ikke kan overtage det.

## Ting, der er værd at vide

- Hjemmeadresse, telefonnummer og referencernes numre er bevidst udeladt, fordi siden er offentlig. Kontakt sker via mail og LinkedIn.
- YouTube-projekterne viser automatisk videoens eget billede. De andre projekter viser et farvefelt med platformens navn, indtil I lægger et eget billede ind.

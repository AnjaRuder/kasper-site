/*
  PORTFOLIO – her tilføjer, retter og fjerner I projekter.

  Hvert projekt er en blok mellem { og }. Kopiér en eksisterende blok,
  ret teksterne, og gem filen. Rækkefølgen her er rækkefølgen på siden.

  Felter:
    titel     Projektets navn
    sted      Arbejdsgiver, kunde eller medie (vises over titlen)
    typer     En eller flere af: "video", "podcast", "artikel", "some"
              ("some" = sociale medier). Styrer filterknapperne.
    tekst     1–2 sætninger om opgaven og din rolle
    link      Fuld adresse til projektet
    knap      Teksten på linket, fx "Se videoen på YouTube"
    youtube   (valgfri) YouTube-ID, så vises videoens eget billede
    billede   (valgfri) sti til eget billede, fx "assets/img/projekt.jpg"
    platform  (valgfri) vises på farvefeltet, når der ikke er et billede
*/
window.PORTFOLIO = [
  {
    titel: "Blue Talent: Herning Ishockey Klubs nye akademi",
    sted: "Metalligaen.TV",
    typer: ["video"],
    tekst: "Indslag produceret på eget initiativ. Optaget på iPhone 15 Pro, redigeret på egen Mac og med grafik, jeg selv har lavet.",
    link: "https://www.youtube.com/watch?v=YNpnC83Ayn0",
    knap: "Se indslaget på YouTube",
    youtube: "YNpnC83Ayn0"
  },
  {
    titel: "Bakken Bears × Bones",
    sted: "Bakken Bears",
    typer: ["video", "some"],
    tekst: "Præsentationsvideo af klubbens nye samarbejde med Bones, hvor teksten bærer de vigtigste pointer.",
    link: "https://www.facebook.com/reel/944002564609726",
    knap: "Se videoen på Facebook",
    platform: "Facebook"
  },
  {
    titel: "Gl. Vardevej: interview med EfB-træner Sancheev Manoharan",
    sted: "Egen podcast",
    typer: ["video", "podcast"],
    tekst: "Videointerview med EfB's cheftræner inden sæsonen 2025/2026 i min egenproducerede podcast.",
    link: "https://www.youtube.com/watch?v=puO0rnCWlWQ",
    knap: "Se interviewet på YouTube",
    youtube: "puO0rnCWlWQ"
  },
  {
    titel: "Førstekæden: dommerspecial med JC Gregersen",
    sted: "Førstekæden",
    typer: ["podcast"],
    tekst: "Efter en omdiskuteret episode på isen i Vojens fik vi kampens dommer med som gæst og gav fansene et forum til at forstå, hvad der skete.",
    link: "https://open.spotify.com/episode/0cx3Ua9kXdHlzZKFfSjdT2",
    knap: "Hør afsnittet på Spotify",
    platform: "Spotify"
  },
  {
    titel: "Teddy Bear Toss",
    sted: "Bakken Bears og Aarhus Universitetshospital",
    typer: ["some"],
    tekst: "LinkedIn-tekst og content til klubbens velgørenhedsprojekt i samarbejde med Aarhus Universitetshospital.",
    link: "https://www.linkedin.com/posts/%F0%9D%90%81%F0%9D%90%9A%F0%9D%90%A6%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%A4%F0%9D%90%9A%F0%9D%90%AC%F0%9D%90%AD-%F0%9D%90%9F%F0%9D%90%A8%F0%9D%90%AB-%F0%9D%90%81%C3%B8%F0%9D%90%AB%F0%9D%90%A7%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%9E%F0%9D%90%AC-ugcPost-7396135566083428352-IGfo/",
    knap: "Se opslaget på LinkedIn",
    platform: "LinkedIn"
  },
  {
    titel: "Golf Company Day",
    sted: "Bakken Bears",
    typer: ["video", "some"],
    tekst: "Videoopsamling på LinkedIn fra klubbens årlige Company Day for samarbejdspartnere.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7371165885979455488/",
    knap: "Se videoen på LinkedIn",
    platform: "LinkedIn"
  },
  {
    titel: "BearsPLUS: netværksmøde i Kulturhus Bunkeren",
    sted: "Bakken Bears",
    typer: ["some"],
    tekst: "LinkedIn-opslag om klubbens netværksmøde med Lars Ytting Bak som gæstetaler.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7371823201879945216/",
    knap: "Se opslaget på LinkedIn",
    platform: "LinkedIn"
  },
  {
    titel: "Annika mistede sin mor og søster til kræft",
    sted: "TV Syd",
    typer: ["artikel"],
    tekst: "Personlig artikel om sorg og åbenhed, skrevet i forbindelse med Knæk Cancer.",
    link: "https://www.tvsyd.dk/varde/annika-mistede-sin-mor-og-soester-til-kraeft-aabenhed-fik-hende-gennem-sorgen",
    knap: "Læs artiklen på tvsyd.dk",
    platform: "TV Syd"
  },
  {
    titel: "Alle mine artikler på TV Syd",
    sted: "TV Syd",
    typer: ["artikel"],
    tekst: "Samlet oversigt over de artikler, jeg har skrevet som freelancejournalist på TV Syd.",
    link: "https://www.tvsyd.dk/forfattere/kasper-buch-petersen",
    knap: "Se artiklerne på tvsyd.dk",
    platform: "TV Syd"
  }
];

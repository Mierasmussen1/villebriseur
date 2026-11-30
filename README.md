# Villebriseur

Statisk webshop-udkast: forside og produktsider bygget efter designet.

## Byg siderne

```
node build.js
```

- Skabeloner og stilark ligger i `src/`.
- Produkter (navn, pris, farver, billedtekster) ligger i `produkter.json`.
- Produktbilleder ligger i `images/produkter/<id>/` og vises i filnavnsorden. `kort.jpg` bruges som kortbillede, hvis den findes.
- `index.html` og `produkt-*.html` bliver genereret, så ret ikke i dem direkte.
- `originaler/` indeholder de oprindelige billeder i fuld størrelse.

# ypariset.fr

Site personnel de Yoann Pariset. Next.js (App Router), three.js, sans base de données ni clé d'API.

L'île de l'accueil et la palette de toute la page suivent l'heure, le lever et le coucher du soleil et la météo de Paris.

## Développer

```bash
npm install
npm run dev
```

`npm test` vérifie la lecture des données et le calcul du temps, `npm run typecheck` les types.

## Données vivantes

Tout passe par `lib/live.ts`. La page et `/api/live` se régénèrent au plus toutes les cinq minutes, et un onglet ouvert se rafraîchit au même rythme.

| Donnée                            | Source             | Cache  |
| --------------------------------- | ------------------ | ------ |
| Température, météo, soleil        | Open-Meteo         | 10 min |
| Pokémon du jour, nombre d'espèces | PokéAPI            | 24 h   |
| Nombre de sets de cartes          | TCGdex             | 24 h   |
| Pokezoo et WatchAnything en ligne | requête directe    | 5 min  |
| Dépôts publics, contributions     | GitHub, sans jeton | 1 h    |

Météo : Open-Meteo.com (CC BY 4.0), créditée par le lien sur la température de l’accueil.

Une source en panne renvoie `null` : le bloc concerné affiche un message ou disparaît.

## Modifier

- Textes FR et EN, parcours, e-mail : `lib/content.ts`
- CV : `CV_SOURCE` dans `lib/content.ts` ; le QR code pointe vers `/cv` et reste valable
- Dépôts à masquer : `HIDDEN` dans `lib/live.ts`
- Décors 3D : `scenes/`

La Villa 3D est privée. Ce dépôt est public : n'y mettre ni son adresse, ni ses plans, ni ses rendus. La chambre affichée est inventée.

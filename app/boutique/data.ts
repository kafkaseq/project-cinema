export interface Film {
  id: number;
  titre: string;
  prix: number;
  image: string;
  description: string;
}

export const films: Film[] = [
  {
    id: 1,
    titre: "2001 : L'Odyssée de l'espace",
    prix: 25,
    image: "/2001.jpg",
    description: "Un chef-d'œuvre de science-fiction qui explore les origines de l'humanité et notre place dans l'univers. Ce film incontournable mêle philosophie et spectacle, offrant des images iconic et une musique inoubliable."
  },
  {
    id: 2,
    titre: "Blade Runner",
    prix: 28,
    image: "/Blade.jfif",
    description: "Dans un futur dystopique, un policier traque des créatures génétiquement créées. Un film noir visionnaire qui questionne la nature de l'humanité avec style et profondeur."
  },
  {
    id: 3,
    titre: "Citizen Kane",
    prix: 20,
    image: "/citizen.jpg",
    description: "Le chef-d'œuvre de Orson Welles raconte l'ascension et la chute d'un magnat de la presse. Film révolutionnaire qui a redéfini le langage cinématographique."
  },
  {
    id: 4,
    titre: "Lawrence d'Arabie",
    prix: 30,
    image: "/Lawrence.jfif",
    description: "L'épopée spectaculaire du colonel Lawrence dans le désert arabique. Une production grandiose avec des paysages époustouflants et une performance mémorable de Peter O'Toole."
  },
  {
    id: 5,
    titre: "Metropolis",
    prix: 22,
    image: "/Metropolis.jpg",
    description: "Le chef-d'œuvre du cinéma muet allemand présente une ville futuriste stratifiée en classes sociales. Une vision prophétique du futur restée étonnamment influente."
  }
];

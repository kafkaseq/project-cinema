export interface Article {
  id: number;
  titre: string;
  extrait: string;
}

export const articles: Article[] = [
  {
    id: 1,
    titre: "L&apos;influence de la philosophie sur le cinéma contemporain",
    extrait: "Une discussion sur les thèmes de la fluidité du soi dans les films modernes..."
  },
  {
    id: 2,
    titre: "La fin de l&apos;histoire et le cinéma dystopique",
    extrait: "Comment les menaces contre les systèmes politiques sont représentées à l'écran..."
  },
  {
    id: 3,
    titre: "Esthétique et tragédie : L&apos;ombre de Mishima dans le cinéma",
    extrait: "Analyse de la beauté destructrice et du rituel dans les œuvres classiques..."
  }
];

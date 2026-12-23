/** Espaces insécables devant la ponctuation double, « € » et « h », et dans les guillemets. */
const nbsp = (text: string): string =>
  text
    .replace(/ (?=[?!:;»€])/g, '\u00a0')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) h\b/g, '$1\u00a0h');

/**
 * Déclare les textes d'une page (fichiers `*-content.ts`) et y pose les espaces insécables.
 *
 * Mise en forme possible dans les textes affichés avec [appText] :
 *   **gras**   __police à chasse fixe__   \n (retour à la ligne)
 *   [[ecole]] (lien vers l'école)   [[telephone]] (numéro cliquable)
 */
export function defineContent<T>(content: T): T {
  if (typeof content === 'string') {
    return nbsp(content) as T;
  }
  if (Array.isArray(content)) {
    return content.map((item) => defineContent(item)) as T;
  }
  if (content !== null && typeof content === 'object') {
    return Object.fromEntries(
      Object.entries(content).map(([key, value]) => [key, defineContent(value)]),
    ) as T;
  }
  return content;
}

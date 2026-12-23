/** Espaces insécables devant la ponctuation double, « € » et « h », et dans les guillemets. */
export const nbsp = (text: string): string =>
  text.replace(/ (?=[?!:;»€])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) h\b/g, '$1\u00a0h');

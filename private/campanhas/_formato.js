/* Formato compacto dos roteiros de Reels (mesmos campos dos kits escritos à mão):
   rl(carrossel, nivel, nome, duracao, ideia, preparar, [abertura: filmar, fala], [[cena: filmar, texto] × 3],
      [final: filmar, texto], semAparecer, legenda) */
export const rl = (carrossel, nivel, nome, duracao, ideia, preparar, [af, ff], cenas, [fimF, fimT], semAparecer, legenda) => ({
  id: `r-${carrossel}`, carrossel, nivel, nome, duracao, ideia, preparar,
  abertura: { filmar: af, fala: ff }, cenas: cenas.map(([filmar, texto]) => ({ filmar, texto })),
  final: { filmar: fimF, texto: fimT }, semAparecer, legenda
});
/* sequência de Stories: sq(carrossel, nivel, nome, ideia, prep, [tela1, tela2, tela3]) */
export const sq = (carrossel, nivel, nome, ideia, prep, telas) => ({ id: `s-${carrossel}`, carrossel, nivel, nome, ideia, prep, telas });

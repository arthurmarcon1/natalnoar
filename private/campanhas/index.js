/* Conteúdo pago de cada campanha. Só é entregue pela função api/campanha.js,
   para quem tem um link de acesso válido, e filtrado pelo plano comprado. */
import presentesPorOrcamento from "./presentes-por-orcamento.js";
import seuToqueNasFestas from "./seu-toque-nas-festas.js";

import looksParaCelebrar from "./looks-para-celebrar.js";
import favoritosDaLoja from "./favoritos-da-loja.js";
import natalDeUltimaHora from "./natal-de-ultima-hora.js";
import looksParaAVirada from "./looks-para-a-virada.js";
import porTrasDoResultado from "./por-tras-do-resultado.js";
import umTempoParaCuidar from "./um-tempo-para-cuidar.js";
import memoriasDeDezembro from "./memorias-de-dezembro.js";
import umAnoDeBoasHistorias from "./um-ano-de-boas-historias.js";
export const CAMPANHAS = {
  "presentes-por-orcamento": presentesPorOrcamento,
  "seu-toque-nas-festas": seuToqueNasFestas,
  "looks-para-celebrar": looksParaCelebrar,
  "favoritos-da-loja": favoritosDaLoja,
  "natal-de-ultima-hora": natalDeUltimaHora,
  "looks-para-a-virada": looksParaAVirada,
  "por-tras-do-resultado": porTrasDoResultado,
  "um-tempo-para-cuidar": umTempoParaCuidar,
  "memorias-de-dezembro": memoriasDeDezembro,
  "um-ano-de-boas-historias": umAnoDeBoasHistorias
};

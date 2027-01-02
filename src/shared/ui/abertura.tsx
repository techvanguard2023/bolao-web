import type { CSSProperties } from "react";

const PONTOS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
/** Na ordem em que chegam: a primeira desce até o fim da diagonal. */
const BOLAS = [6, 4, 2];
const NOME = "Bolão Web";

/** Uma vez por abertura do app ou da aba; recarregar a página não repete. Roda antes da primeira pintura. */
const MARCAR_COMO_VISTA = `try{if(sessionStorage.getItem("abertura"))document.documentElement.dataset.abertura="vista";sessionStorage.setItem("abertura","1")}catch(e){}`;

/**
 * Tela de abertura: o sorteio da marca. A animação é toda do globals.css e termina sozinha,
 * então a página aparece mesmo que o JavaScript falhe.
 */
export function Abertura() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARCAR_COMO_VISTA }} />
      <div className="abertura" aria-hidden>
        <div className="abertura-marca">
          {PONTOS.map((casa) => (
            <span key={casa} className="abertura-ponto" style={posicao(casa, linha(casa) + coluna(casa))} />
          ))}
          {BOLAS.map((casa, ordem) => (
            <span key={casa} className="abertura-bola" style={posicao(casa, ordem)} />
          ))}
        </div>
        <p className="abertura-nome font-titulo">
          {Array.from(NOME, (letra, ordem) => (
            <span key={ordem} style={{ "--ordem": ordem } as CSSProperties}>
              {letra === " " ? "\u00A0" : letra}
            </span>
          ))}
        </p>
      </div>
    </>
  );
}

const linha = (casa: number): number => Math.floor(casa / 3);
const coluna = (casa: number): number => casa % 3;

function posicao(casa: number, ordem: number): CSSProperties {
  return { "--linha": linha(casa), "--coluna": coluna(casa), "--ordem": ordem } as CSSProperties;
}

# Triagem+ — plugin que gera o protótipo da app no Figma

Recria a app React (`src/App.jsx` e ecrãs) como protótipo mobile clicável no Figma: 93 ecrãs (390 × 844), componentes interativos e 281 interações.

## Correr (uma vez, ~1 min)

1. Abra o ficheiro **Triagem+ — Protótipo da app (mobile)** na app **Figma desktop**.
2. Menu **Plugins → Development → Import plugin from manifest…** e escolha `manifest.json` desta pasta.
3. **Plugins → Development → Triagem+ — gerar protótipo da app**.

É criada a página **Triagem+ · Protótipo (app)**. A página antiga `App`, com os componentes parciais, pode ser apagada.

## Apresentar

No painel *Prototype*, escolha o dispositivo **iPhone 13/14** e carregue em ▶ **Present**. Há 10 fluxos: Tutorial → Início, Sintomas, Triagem (dor de ouvido → urgências), Assistente de voz, os resultados 112, profissional e cuidados em casa, Histórico e Perfil.

## O que reproduz do código

- **Rotas:** todas as do `App.jsx`, cada uma numa secção com o caminho no nome.
- **Barra inferior:** 5 separadores, com o botão Triagem elevado ao centro.
- **Questionário:** uma pergunta por ecrã (pergunta por responder → respondida), «Anterior», pré-preenchimento, perguntas de IA a roxo, revisão com lápis e confirmação antes de enviar.
- **Temporizadores:** análise (0,9 s por passo; 0,4 s na emergência), microfone simulado (2,2 s), pulseira (1,6 s), assistente «a escrever» (1 s), ambulância (8 s) e chamada (3 s).
- **Bottom sheets:** sobem com Smart Animate e fecham ao tocar fora ou no X.
- **Componentes interativos:** opções, escala de dor, avaliação 1–7, controlos segmentados, interruptor, perguntas frequentes e «Ver sintomas e relatório».
- **Chamadas 112 / SNS 24:** confirmação → «A ligar…» → «Em chamada»; «Cancelar» e «Terminar» voltam atrás.
- **Swipe no tutorial:** arrastar passa ao diapositivo seguinte.

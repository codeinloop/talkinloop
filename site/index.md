# Talk in Loop: a plateia entra na palestra pelo celular

> Slides de código aberto para quem palestra. Quem assiste escaneia o QR do slide, reage, vota e recebe os links que você cita, em tempo real. Você passa os slides pelo celular, com o roteiro e o cronômetro na mão.

Grátis e de código aberto. Sem conta para você, sem cadastro para a plateia. Só precisa de Docker.

- Site: https://talkinloop.codeinloop.com.br/
- Código: https://github.com/codeinloop/talkinloop
- [English](https://talkinloop.codeinloop.com.br/en/)

## Não usa terminal? Peça para um agente

Cole o pedido abaixo num agente de IA que roda comandos no seu computador, como o Claude Code (também no app de desktop do Claude), o Codex ou o Cursor. Ele instala o que faltar, sempre com a sua permissão, e monta a apresentação junto com você.

```text
Quero montar uma apresentação com o Talk in Loop (https://github.com/codeinloop/talkinloop). Não sei programar: faça cada passo por mim e fale comigo sem jargão.

1. Descubra se o meu computador é Windows, macOS ou Linux e confira se tenho Git, Node.js 22.18 ou mais novo, Docker e o Chrome ou o Edge. Instale o que faltar pelo jeito oficial do meu sistema. Antes de cada instalação, diga o que vai instalar e para quê, e me avise quando eu precisar digitar a senha, clicar em algo na tela ou reiniciar o computador.
2. Baixe o projeto numa pasta fácil de achar, leia o AGENTS.md e siga a skill em .claude/skills/nova-apresentacao. Se eu já tiver slides prontos, use a .claude/skills/migrar-apresentacao.
3. Me pergunte o que a skill pede (tema, público, tempo de fala, a frase que a plateia deve levar para casa) e se tenho um roteiro, um artigo ou um arquivo de slides para aproveitar.
4. Gere as imagens dos slides, confira se nada ficou cortado e me mostre.
5. Suba a apresentação com o Docker e me explique qual link abro no notebook ligado ao projetor, qual endereço a plateia usa e como passo os slides pelo celular. Lembre que o link com token é só meu e não pode aparecer no telão.
```

## O celular já está na mão da plateia

Hoje ele compete com você. Aqui ele vira parte da palestra.

| Hoje | Com o Talk in Loop |
|---|---|
| “Alguma pergunta?” e a sala em silêncio. | A sala responde 👍 ou 👎 em segundos. Você pergunta em voz alta, em qualquer slide, e o placar aparece no telão. |
| Gente fotografando o slide para pegar um link. | O link chega no celular de quem assiste. Aparece quando você chega no slide e fica lá até o fim da palestra. |
| Você não sabe se a sala está com você. | As reações sobem no telão na hora. Depois, as métricas mostram quais slides mais mexeram com a sala e quais links foram abertos. |
| Uma ferramenta de enquete em outra aba. | A interação mora dentro do próprio deck. Não tem aba para trocar, conta para criar nem plano para assinar. |

- **200** celulares reagindo ao mesmo tempo no teste de carga, sem travar o telão.
- **4/s** é o máximo de mensagens que cada celular recebe: as reações vão em lote.
- **0** contas para criar. Nem você, nem a plateia.

## Três telas, cada pessoa com a sua

Estas são capturas do produto rodando, sem montagem.

- **O telão.** Os slides, as reações subindo e o placar da votação enquanto ela está aberta. Roda em localhost: não depende da internet do evento.
- **A plateia.** Entra pelo QR, sem instalar nada. Reage, vota e abre os links do slide.
- **Quem apresenta.** Roteiro, cronômetro, ponteiro e os botões de avançar, tudo com uma mão.

## Do clone ao palco em três passos

Você precisa de Git e Docker. Não precisa de conta em lugar nenhum, nem de domínio.

```bash
git clone https://github.com/codeinloop/talkinloop
cd talkinloop
docker compose up --build
```

1. **Clone e suba.** Ele sobe o servidor com os slides dentro e abre um túnel gratuito do Cloudflare.
2. **Abra o link do palco.** No notebook ligado ao projetor. O QR da plateia aparece nos slides sozinho.
3. **Aponte o celular para o terminal.** O QR impresso ali abre o passador. Quem tem esse link comanda os slides.

O que sobe é a apresentação inicial, com um slide para cada recurso. Para a sua, `npm run new -- minha-palestra` copia essa base, ou um agente de código migra o seu PowerPoint. [O passo a passo está no README.](https://github.com/codeinloop/talkinloop/blob/main/README.pt-BR.md#fazer-a-sua-apresenta%C3%A7%C3%A3o)

## O que vem junto

- **Reações no telão.** Você escolhe os emojis. Um robô opcional bate palma quando a sala fica em silêncio.
- **Votação em qualquer slide.** Você pergunta em voz alta, a sala responde 👍 ou 👎, um voto por celular.
- **Links por slide.** Cada fonte que você cita aparece no celular da plateia na hora, e fica lá até o fim.
- **A tela no celular.** Para quem está longe do telão: o slide atual vai para o celular, com zoom.
- **Passador com ponteiro.** Arraste o dedo na prévia e um laser, ou um holofote, aparece no telão.
- **Métricas depois.** Pico de gente, reações por slide, votos e cliques em cada link. Sem guardar dado pessoal.
- **Tema sem tocar em CSS.** Cores e fontes num arquivo de configuração, com tema claro e escuro.
- **Traga a sua apresentação.** Uma skill para agentes de código migra PowerPoint, Google Slides e Keynote, com as notas do apresentador.
- **Slides em React.** Blocos prontos para listas, cartões, etapas, números, código e vídeo. Exporta em PDF.
- **Português e inglês.** A interface da plateia e do passador segue o idioma da apresentação.

## Antes de subir no palco (perguntas frequentes)

### Preciso refazer os meus slides?

Não do zero. O repositório traz uma skill para agentes de código que migra PowerPoint, Google Slides, Keynote, PDF, reveal.js e Markdown, com as notas do apresentador. Ela reescreve o conteúdo nos blocos daqui; não copia o layout antigo caixa por caixa.

### Preciso saber React?

Os slides são um arquivo TSX, mas você monta com blocos prontos: listas, cartões, etapas, números, código e vídeo. Cores e fontes ficam num arquivo de configuração. Se preferir, um agente de código escreve os slides a partir do seu roteiro.

### E se a internet do evento cair?

Você segue apresentando. Os slides e os vídeos saem do seu notebook, em localhost; só a plateia fica sem reagir até a rede voltar. O hotspot do celular serve de plano B.

### Aguenta uma sala grande?

O túnel rápido do Cloudflare aceita 200 requisições ao mesmo tempo e troca de endereço a cada subida. Para sala grande ou endereço fixo, o mesmo comando aceita um túnel nomeado, com o seu domínio. [Neste vídeo eu explico como o túnel funciona.](https://youtu.be/mKwYfgOIAYg)

### Alguém da plateia consegue mexer nos meus slides?

Não. A página da plateia só reage, vota e abre links. Passar slide, abrir votação e ver as métricas exigem o link com token, que só aparece no seu terminal. Por isso, deixe o terminal fora do telão.

### A plateia precisa instalar ou se cadastrar?

Não. É uma página web que abre pelo QR. Nenhum dado pessoal é guardado: o voto único usa um id aleatório salvo no navegador, e o IP não é registrado.

### Quanto custa?

Nada. O código é AGPL-3.0 e roda no seu notebook. Os seus slides são seus, com a licença que você quiser.

## Criado por Danilo Dorgam, do Code in Loop

Nasceu para uma palestra no DevOpsDays Brasília 2026 e virou projeto aberto porque o pessoal pediu. Eu escrevo e gravo sobre desenvolvimento, DevOps e homelab. Se você apresentar com ele, me conta.

- [Code in Loop](https://codeinloop.com.br/links): todos os links
- [YouTube](https://www.youtube.com/@codeinloopbr): @codeinloopbr
- [Instagram](https://www.instagram.com/danilodorgam): @danilodorgam
- [LinkedIn](https://www.linkedin.com/in/danilodorgam/): Danilo Dorgam

Código sob AGPL-3.0. Os seus slides são seus, com qualquer licença.

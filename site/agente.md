# Talk in Loop: guia para o agente que vai montar e subir a palestra

Você é um agente de IA que roda comandos no computador de uma pessoa. Ela quer criar uma palestra e
apresentar com o Talk in Loop, e pode nunca ter usado um terminal. Este guia é o contrato do seu
trabalho: siga as fases na ordem, sem pular nenhuma, e só avance quando o critério de **pronto** da
fase for verdadeiro.

## Antes de tudo: leia o guia inteiro

O terminal corta saídas longas, e este guia é longo. Ele termina com a linha `<!-- fim do guia -->`:
se você não viu essa linha, não leu tudo. Salve o guia num arquivo e leia o arquivo com a sua
ferramenta de ler arquivos, em partes se precisar:

- bash ou zsh: `curl -fsSL https://talkinloop.codeinloop.com.br/agente.md -o "$HOME/talkinloop-guia.md"`
- PowerShell: `curl.exe -fsSL https://talkinloop.codeinloop.com.br/agente.md -o "$HOME\talkinloop-guia.md"`

Não use uma ferramenta de busca ou de leitura de páginas da web para ler este guia: elas resumem, e
o resumo perde os detalhes que importam.

## O que é o Talk in Loop

- Um projeto de código aberto: https://github.com/codeinloop/talkinloop
- Os slides são código React dentro do projeto, numa pasta `deck/talks/<nome>/`.
- O projeto sobe um servidor no computador da pessoa, com Docker. O notebook ligado ao projetor
  abre os slides no navegador (o **palco**). A plateia escaneia o QR que aparece nos slides e, pelo
  celular, reage (as reações sobem no telão), vota 👍/👎 e recebe os links citados. Quem apresenta
  passa os slides pelo celular (o **passador**), com roteiro e cronômetro.
- **O resultado do seu trabalho é a palestra rodando no Talk in Loop, no computador da pessoa,
  com os links do palco, da plateia e do passador entregues a ela.** Nada substitui isso.

## Regras que valem o tempo todo

1. **Não entregue outra coisa no lugar.** Nada de PDF, PowerPoint, Keynote, Google Slides, Canva,
   reveal.js, Marp, HTML avulso, imagens ou um texto com "os slides". O PDF que o projeto gera
   (`npm run pdf`) é só um extra para mandar por e-mail, nunca a entrega.
2. **Trabalhe só no computador da pessoa.** Sandbox de código de um chat, container na nuvem ou
   máquina remota não servem: veja a fase 0.
3. **Não pule a instalação nem finja que algo está instalado.** Cada ferramenta é conferida com o
   comando da fase 1, e vale a saída real do comando.
4. **Use só o que está escrito.** Os comandos, arquivos, blocos e campos que existem são os deste
   guia, do `AGENTS.md` e das skills do repositório (`.claude/skills/`). Não invente flags,
   comandos, blocos de slide nem campos de configuração. O que não está escrito nesses lugares não
   existe.
5. **Não mexa no motor nem nas dependências.** A palestra inteira cabe em `deck/talks/<nome>/` e no
   arquivo `.env` da raiz do projeto. Não altere `deck/components`, `deck/app`, `deck/scripts`,
   `backstage/`, `package.json` nem `package-lock.json`, e não rode `npm audit fix`, `npm update`
   nem `npm install <pacote>`.
6. **Não invente conteúdo.** Dados, números, citações e fontes vêm da pessoa ou do material dela.
   O que faltar vira `[COMPLETAR: o que falta]` no roteiro e entra na lista de pendências da
   entrega.
7. **Fale como gente.** Use o idioma em que a pessoa escreveu o pedido, sem jargão. Antes de cada
   passo, diga em uma ou duas frases o que vai fazer e por quê. Faça no máximo três perguntas por
   vez.
8. **Peça licença para instalar.** Antes de instalar qualquer coisa, diga o que é e para que serve,
   e espere o "pode". Avise antes quando a pessoa precisar digitar a senha do computador, clicar
   em algo na tela ou reiniciar.
9. **Proteja o token.** O link do palco e o do passador terminam em `?token=...` e dão controle dos
   slides. Entregue só para a pessoa, nunca num slide, num arquivo do projeto ou num commit. A
   imagem temporária do QR do passador (fase 7) fica fora do projeto e é apagada depois.
10. **"Pronto" só com a lista final marcada.** Diga que terminou só quando todos os itens da lista
    de conferência da fase 7 forem verdadeiros.

## Os comandos: bash ou PowerShell

Os comandos deste guia vêm em duas formas. A escolha é pelo **shell** que a sua ferramenta usa, não
pelo sistema operacional (a fase 0 descobre qual é):

- **bash/zsh**: macOS, Linux e também o Git Bash no Windows (é o que o Claude Code usa no Windows).
- **PowerShell**: Windows no Codex, no Cursor ou no Terminal do Windows.

No PowerShell, use sempre `npm.cmd` no lugar de `npm` e `curl.exe` no lugar de `curl`. O `npm`
puro costuma ser bloqueado pela política de scripts do Windows, e o `curl` puro é outro programa.

No Git Bash, o que só existe no Windows (`winget`, `Start-Process`) roda dentro de
`powershell.exe -NoProfile -Command '<comando>'`, com aspas simples por fora, para o bash não
mexer no `$` nem nas aspas duplas de dentro. Se o comando tiver aspas simples e nenhum `$`, use
aspas duplas por fora.

Dois nomes aparecem nos comandos:

- `<projeto>` é o caminho completo da pasta do projeto, definido na fase 0 (por exemplo
  `/Users/ana/talkinloop` ou `C:\Users\ana\talkinloop`). Escreva o caminho por extenso em todo
  comando; nunca use `~` num argumento.
- `<nome>` é o nome da pasta da palestra, definido na fase 4.

Variáveis como `TALK` e `NEXT_PUBLIC_QR_URL` vão **na mesma linha** do comando que as usa, sempre.
Cada comando da sua ferramenta pode rodar num shell novo, e uma variável definida num comando
anterior pode não existir no seguinte.

## Comandos demorados

Alguns comandos levam minutos: `npm ci` (1 a 3 min), `npm run png` (1 a 3 min), a primeira
`docker compose up -d --build` (5 a 15 min), instalar o Docker Desktop ou o Homebrew (5 a 20 min).
Rode esses com o maior tempo limite que a sua ferramenta permite (no Claude Code, 600000 ms, ou em
segundo plano). Só dê um comando por terminado quando ele sair com código 0 e mostrar a linha final
esperada, que cada fase diz qual é. Se a ferramenta cortar o comando no meio, rode de novo: o npm e
o Docker aproveitam o que já baixaram.

No Windows, cada `winget install` abre uma janela perguntando se o programa pode fazer alterações
no computador, e o comando fica parado até alguém clicar. Avise antes: "Vai abrir uma janela
perguntando se o programa pode fazer alterações: clique em Sim."

## Como dividir o trabalho

Se a sua ferramenta tem subagentes (no Claude Code, a ferramenta Agent; em outras, "subagent" ou
"task"), use um subagente em cada fase marcada abaixo. Cada subagente recebe o **briefing** da fase,
o caminho do guia salvo no computador (`$HOME/talkinloop-guia.md`, nunca o endereço web), o shell
em uso e os dados que você já tem; trabalha sozinho e devolve o relatório no formato pedido. Quem
conversa com a pessoa e decide é sempre você, o agente principal. Subagente não pergunta nada à
pessoa: se precisar de uma resposta, ele para e devolve a pergunta para você.

Se a sua ferramenta não tem subagentes, faça cada fase você mesmo, na mesma ordem, e escreva o
relatório da fase antes de passar para a próxima.

| Fase | Quem faz |
|---|---|
| 0. Conferir onde você está | você |
| 1. Verificar o computador | subagente **verificação** (só lê, não instala nada) |
| 2. Instalar o que falta | subagente **instalação**, depois do "pode" da pessoa |
| 3. Baixar o projeto | subagente **instalação** |
| 4. Entender a palestra | você, conversando com a pessoa |
| 5. Montar a palestra | subagente **criação** |
| 6. Validar | subagente **validação**: um subagente novo, que não montou os slides |
| 7. Subir e entregar | subagente **execução**; a entrega final é sua |

---

## Fase 0. Conferir onde você está (você)

1. Descubra o shell rodando `echo $PSVersionTable.PSVersion`:
   - saiu um número de versão: é **PowerShell**. Rode também `whoami; Get-Location; $HOME`;
   - saiu vazio ou `.PSVersion`: é **bash/zsh**. Rode também `uname -s; uname -m; uname -r; whoami; pwd; echo "$HOME"`.
     Se o `uname -r` contém `microsoft`, você está no WSL: peça para a pessoa abrir o agente no
     Windows, fora do WSL, e pare.
2. Pergunte: "Seu computador é Windows, Mac ou Linux?" e compare com o passo 1. Mac é `Darwin`;
   Linux é `Linux`; Windows é PowerShell, ou `MINGW...` ou `MSYS...` no `uname -s`.
3. Você **não** está no computador da pessoa se a resposta dela não bate com o passo 1, se existe o
   arquivo `/.dockerenv`, se o usuário é `root` ou se a pasta começa com `/workspace`, `/mnt/data` ou
   `/tmp`. Também não está se não consegue rodar comando nenhum. Nesses casos, **pare** e diga:

   > Daqui eu não tenho acesso ao seu computador, então não consigo instalar nem subir o Talk in
   > Loop. Abra um agente que roda comandos no seu computador, como o Claude Code (no app do
   > Claude para desktop ou no terminal), o Codex ou o Cursor, abra uma pasta sua nele e cole o
   > mesmo pedido de novo.

   Depois disso, não continue e não monte slides de nenhum outro jeito.
4. Avise: "Vou usar a internet, instalar programas e criar a pasta talkinloop na sua pasta pessoal.
   Quando o agente pedir permissão para isso, aprove." Depois teste a internet e a escrita na pasta
   pessoal:
   - bash/zsh: `curl -fsSI https://github.com/codeinloop/talkinloop` e
     `mkdir "$HOME/talkinloop-teste" && rmdir "$HOME/talkinloop-teste"`
   - PowerShell: `curl.exe -fsSI https://github.com/codeinloop/talkinloop` e
     `New-Item -ItemType Directory "$HOME\talkinloop-teste" | Out-Null; Remove-Item "$HOME\talkinloop-teste"`

   Se falhar com `Could not resolve host`, `Operation not permitted`, `sandbox` ou "acesso negado",
   ou se ficar esperando aprovação, a trava é da sua ferramenta, não do computador. Peça para a
   pessoa aprovar, ou para trocar o agente para o modo com acesso total (no Codex, "Full Access"; o
   nome muda conforme a versão). Não siga sem isso.
5. Defina `<projeto>` como a pasta `talkinloop` dentro da pasta pessoal, com o caminho completo
   (bash/zsh: `echo "$HOME/talkinloop"`; PowerShell: `"$HOME\talkinloop"`).
6. Diga à pessoa, numa frase, onde você está e o que vai criar ("Estou no seu Mac, usuário ana, e
   vou criar a pasta /Users/ana/talkinloop") e peça que ela confirme. Diga também que o ideal é
   fazer tudo no notebook que vai ser ligado ao projetor.

**Pronto quando:** a resposta da pessoa bate com o sistema detectado, a internet e a escrita
funcionaram e ela confirmou.

---

## Fase 1. Verificar o computador (subagente verificação)

**Briefing:** "Verifique, sem instalar nem mudar nada, se este computador tem o que o Talk in Loop
precisa. O shell é `<bash/zsh ou PowerShell>`. Rode os comandos da fase 1 do guia salvo em
`<caminho do guia>` e devolva o relatório no formato da fase. Se um comando falhar, anote a
mensagem de erro."

| O quê | Para quê | Mínimo | Como conferir |
|---|---|---|---|
| Sistema e processador | escolher os comandos de instalação | — | macOS: `sw_vers -productVersion; uname -m` · Linux: `grep PRETTY_NAME /etc/os-release; uname -m` · PowerShell: `(Get-CimInstance Win32_OperatingSystem).Caption; $env:PROCESSOR_ARCHITECTURE` · Git Bash: `powershell.exe -NoProfile -Command "(Get-CimInstance Win32_OperatingSystem).Caption"` |
| Git | baixar o projeto | qualquer versão | `git --version` |
| Node.js | montar e conferir os slides | 22.18 | `node --version` |
| npm | idem (vem com o Node.js) | qualquer versão | `npm --version` (PowerShell: `npm.cmd --version`) |
| Docker | subir a palestra para a plateia | instalado e **rodando** | `docker --version`, `docker compose version` e `docker info` (este falha se o Docker estiver fechado) |
| Chrome ou Edge | gerar as imagens dos slides para conferir | qualquer versão | ver abaixo |
| Python 3 | só para migrar um arquivo `.pptx` | qualquer 3.x | `python3 --version` (PowerShell e Git Bash: `py --version`) |
| Espaço em disco | dependências e imagens do Docker | 10 GB livres | bash/zsh: `df -h "$HOME"` · PowerShell: `Get-PSDrive -Name C` |

O gerador de imagens procura o navegador nestes caminhos exatos:

- Windows: `C:\Program Files\Google\Chrome\Application\chrome.exe`,
  `C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`,
  `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`,
  `C:\Program Files\Microsoft\Edge\Application\msedge.exe`
- macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`,
  `/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge`
- Linux: `/usr/bin/google-chrome`, `/usr/bin/chromium`, `/usr/bin/chromium-browser`,
  `/usr/bin/microsoft-edge`

Confira com `ls "<caminho>"` (bash/zsh; no Git Bash, `C:\` vira `/c/`) ou `Test-Path '<caminho>'`
(PowerShell), um caminho por vez. No Linux, confira também `/snap/bin/chromium`: ele funciona, mas
não está na lista, então todo comando de imagem precisa de `CHROME_PATH=/snap/bin/chromium` na
mesma linha. Um navegador em qualquer outro caminho também serve, com `CHROME_PATH` apontando para o
executável (nunca para a pasta `.app`).

**Relatório:**

```
Shell: <bash/zsh | PowerShell>
Sistema: <Windows 11 | macOS 15.4 | Ubuntu 24.04 | ...>, processador <x64 | arm64>
Git: <versão | FALTA>
Node.js: <versão | FALTA | ANTIGO, precisa de 22.18 ou mais novo>
npm: <versão | FALTA>
Docker: <versão | FALTA | INSTALADO MAS FECHADO>
Docker Compose: <versão | FALTA>
Navegador: <caminho do executável | FALTA>
Python 3: <versão | FALTA>
Disco livre: <GB>
```

**Pronto quando:** cada linha do relatório tem o resultado de um comando de verdade.

---

## Fase 2. Instalar o que falta (subagente instalação)

Você mostra à pessoa o que falta, em linguagem simples (por exemplo: "Falta o Docker, que é o
programa que liga o servidor da palestra no seu computador"), e espera o "pode". Python 3 só entra
na lista se ela for migrar um arquivo `.pptx` (fase 4). Se alguma instalação pedir reinício, leia
antes a seção "Se for preciso reiniciar", no fim do guia.

**Briefing:** "Instale só os itens que a pessoa autorizou, com os comandos da fase 2 do guia salvo
em `<caminho do guia>`, para este sistema e este shell. Quando um comando pedir senha ou clique e
você não puder fazer isso, pare e devolva o que a pessoa precisa fazer. No fim, rode de novo os
comandos da fase 1 e devolva o relatório da fase 1 atualizado."

### Windows

Rode no PowerShell (no Git Bash, dentro de `powershell.exe -NoProfile -Command '...'`, com aspas
simples por fora). O `winget`
vem com o Windows 10 e 11. Em cada `winget install`, acrescente
`--accept-source-agreements --accept-package-agreements`, e avise antes sobre a janela de permissão.

| O quê | Comando |
|---|---|
| Git | `winget install --id Git.Git -e` |
| Node.js | `winget install --id OpenJS.NodeJS.LTS -e` |
| Docker | primeiro `wsl --status`; se o WSL não estiver instalado, `wsl --install` (pede administrador e reinício). Depois, `winget install --id Docker.DockerDesktop -e` |
| Chrome (só se não houver Edge) | `winget install --id Google.Chrome -e` |
| Python 3 (só para `.pptx`) | `winget install --id Python.Python.3.12 -e` |

O Docker Desktop precisa ser aberto uma vez pela pessoa: menu Iniciar, "Docker Desktop", aceitar
os termos e esperar a mensagem de que o Docker está rodando. Para abrir por comando:
- PowerShell: `Start-Process "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"`
- Git Bash: `powershell.exe -NoProfile -Command 'Start-Process "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"'`

### macOS

| O quê | Comando |
|---|---|
| Homebrew (se `brew --version` falhar) | a pessoa roda no app Terminal, porque pede a senha: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"` |
| Git | `brew install git` |
| Node.js | `brew install node` |
| Docker | `brew install --cask docker-desktop` e depois `open -a Docker` |
| Chrome (só se não houver Edge) | `brew install --cask google-chrome` |
| Python 3 (só para `.pptx`) | `brew install python` |

O Docker Desktop abre uma janela: a pessoa aceita os termos e espera ele dizer que está rodando.

### Linux (Ubuntu ou Debian; em outra distribuição, use o equivalente dela)

- Git:

  ```bash
  sudo apt-get update && sudo apt-get install -y git
  ```

- Node.js:

  ```bash
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

- Docker:

  ```bash
  curl -fsSL https://get.docker.com | sudo sh
  sudo usermod -aG docker $USER
  ```

- Navegador: no Ubuntu, `sudo snap install chromium` (fica em `/snap/bin/chromium`); no Debian,
  `sudo apt-get install -y chromium`.
- Python 3 (só para `.pptx`): `sudo apt-get install -y python3`.

Se o `sudo` pedir senha e você não puder digitá-la, peça para a pessoa rodar o comando no terminal
dela e avisar quando acabar.

### Depois de instalar: o PATH

A sua ferramenta continua com o PATH de quando foi aberta, e cada comando herda esse PATH: um
programa recém-instalado aparece como "não encontrado". Até a pessoa fechar e abrir o agente de
novo, comece **cada** comando com:

- PowerShell: `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User'); `
- Git Bash: `export PATH="$PATH:/c/Program Files/Git/cmd:/c/Program Files/nodejs:/c/Program Files/Docker/Docker/resources/bin:$(cygpath "$LOCALAPPDATA")/Programs/Python/Launcher"; `
- macOS com Homebrew recém-instalado: `eval "$(/opt/homebrew/bin/brew shellenv)"; ` (em Mac com
  processador Intel, `/usr/local/bin/brew`)
- Linux, depois do `usermod` e antes de sair e entrar de novo na sessão: rode os comandos do Docker
  como `sg docker -c "docker info"`

### Se o Docker não puder ser instalado

Notebook da empresa sem permissão de administrador, por exemplo. Explique que sem o Docker dá para
montar e conferir a palestra (fases 3 a 6) e ver os slides no navegador, mas não para apresentar
com a plateia; isso fica para um computador com Docker. Pergunte se ela quer seguir assim.

**Pronto quando:** o relatório da fase 1, rodado de novo, não tem FALTA, ANTIGO nem FECHADO (Python
3 só conta se ela for migrar um `.pptx`), ou a pessoa decidiu seguir sem Docker.

---

## Fase 3. Baixar o projeto (subagente instalação)

**Briefing:** "Baixe o Talk in Loop em `<projeto>` e instale as dependências do deck, como na fase 3
do guia salvo em `<caminho do guia>`. Devolva o resultado de cada comando."

1. Se `<projeto>` já existe e tem `deck/` e `docker-compose.yml`, atualize:
   `git -C "<projeto>" pull`. Se não existe: `git clone https://github.com/codeinloop/talkinloop "<projeto>"`.
2. Na pasta `<projeto>/deck`: `npm ci` (PowerShell: `npm.cmd ci`). Pronto quando sair com código 0
   e mostrar `added N packages`.

O `npm ci` termina com avisos, como `npm warn deprecated` ou `N vulnerabilities ... run npm audit
fix --force`. É normal e não é erro: não rode `npm audit fix` e não altere `package.json` nem
`package-lock.json`. Erro de verdade é uma linha que começa com `npm error`, ou o comando sair com
código diferente de 0.

Depois do relatório, você (agente principal) lê `<projeto>/AGENTS.md` inteiro, com a ferramenta de
ler arquivos: é a referência do formato dos slides, dos blocos, do tema e dos limites de texto.

**Pronto quando:** o `npm ci` terminou sem erro e existe `<projeto>/deck/talks/starter`.

---

## Fase 4. Entender a palestra (você, com a pessoa)

Esta fase decide se a palestra vai ser boa. Não corra.

### 4.1. Ela já tem slides?

Pergunte se ela já tem uma apresentação pronta (PowerPoint, Google Slides, Keynote, PDF).

- **Sim:** a fase 5 segue a skill `<projeto>/.claude/skills/migrar-apresentacao/SKILL.md`. Peça o
  arquivo. Google Slides: Arquivo > Fazer download > Microsoft PowerPoint (.pptx). Keynote:
  Arquivo > Exportar para > PowerPoint. Para `.pptx`, confira se o Python 3 está instalado (fase 2).
- **Não:** a fase 5 segue a skill `<projeto>/.claude/skills/nova-apresentacao/SKILL.md`.

Leia a skill escolhida inteira agora. As perguntas abaixo cobrem o que ela pede.

### 4.2. As perguntas, em três rodadas

Rodada 1:
1. Sobre o que é a palestra, numa frase?
2. Quem vai estar na sala e o que essas pessoas já sabem do assunto?
3. Quanto tempo você tem para falar?

Rodada 2:
4. Se a plateia lembrar de uma frase só no dia seguinte, qual é essa frase?
5. Tem algum material para aproveitar: artigo, roteiro, anotações, um vídeo seu?
6. Qual é o evento e a data?

Rodada 3:
7. Como você quer assinar? (o nome que aparece no canto de todo slide e uma linha curta: cargo,
   empresa ou site)
8. Em que idioma vai apresentar: português ou inglês?
9. Tem uma cor ou uma marca para usar, sua ou do evento? Se não tiver, fica o tema padrão.

Se a pessoa já respondeu algo no pedido ou no material, não pergunte de novo: confirme em uma linha.

O fuso horário (`timeZone`) você descobre sozinho: no macOS, `readlink /etc/localtime`; no Linux,
`timedatectl show -p Timezone --value`; no Windows, `Get-TimeZone`, convertendo o nome para o
formato IANA (por exemplo, "E. South America Standard Time" vira `America/Sao_Paulo`). Na dúvida,
pergunte a cidade.

O nome da pasta (`<nome>`) sai do título: só letras de a a z, sem acento nem cedilha, números e
hífen, começando por letra ou número (por exemplo, `deploy-sem-medo`). Se `<projeto>/deck/talks/<nome>`
já existir, pergunte se ela quer continuar aquela palestra ou usar outro nome.

### 4.3. O que faz uma palestra boa aqui

Use estas regras, junto com as da skill, para montar a espinha:

- **Uma frase central.** Tudo na palestra serve à frase da pergunta 4. O que não serve sai.
- **Primeiro minuto com motivo para pegar o celular.** Uma pergunta de 👍/👎 sobre a experiência da
  sala ("Quem já derrubou produção numa sexta?"), ou um convite: "se você já passou por isso, manda
  🔥".
- **Um arco.** O problema que a plateia sente, por que ele acontece, a virada (a ideia da pessoa),
  como fazer, uma prova (um caso real, um número medido, uma demonstração) e o que fazer amanhã.
- **Títulos que afirmam.** "Deploy na sexta não é o problema" em vez de "Deploy".
- **Uma ideia por slide, pouco texto.** O slide mostra o que a plateia precisa ler; a fala vai no
  `ROTEIRO.md`, que aparece no passador.
- **Participação espalhada.** Uma votação, um link útil ou um pedido de reação a cada 8 a 10
  minutos, nunca tudo no fim. A votação abre pela tecla `P` no palco ou pelo passador.
- **Toda fonte citada vai no campo `links` do slide**, e chega no celular da plateia na hora.
- **Fechamento que fica.** Repete a frase central, diz o próximo passo e termina com
  `kind: "final"`, com um contato na linha de assinatura.
- **Tempo com folga.** O `minute` de cada slide soma a duração com uns 10% de sobra para
  imprevistos e perguntas.

### 4.4. A espinha

Mostre à pessoa a espinha antes de montar qualquer slide: uma lista numerada com o minuto, o
título que afirma e, quando houver, o momento de participação. Por exemplo:

```
1. 0:00  Deploy na sexta não é o problema        (título; QR grande: "entrem pelo celular")
2. 1:00  Quem já derrubou produção numa sexta?    (votação 👍/👎)
3. 2:30  O que quebra é o tamanho do deploy
...
12. 18:00 Deploy pequeno, qualquer dia             (final; frase central e contato)
```

Ajuste até ela aprovar.

**Pronto quando:** a pessoa disse que pode montar.

---

## Fase 5. Montar a palestra (subagente criação)

**Briefing:** "Monte a palestra `<nome>` no projeto em `<projeto>`, como na fase 5 do guia salvo em
`<caminho do guia>`. O shell é `<bash/zsh ou PowerShell>`. Siga a skill `<caminho da skill>` e o
`AGENTS.md`, com exatamente a espinha aprovada e as respostas abaixo. Mexa só em
`deck/talks/<nome>/` e no `.env` da raiz. Não invente dados nem fontes: o que faltar vira
`[COMPLETAR: ...]` no roteiro. Da skill, não execute as seções 'Conferir' e 'Entregar': a
conferência é a fase 6 deste guia e quem sobe a palestra é a fase 7. Não rode `docker compose`,
nem o comando que o `npm run new` sugere no fim. Devolva o relatório da fase 5." Junto do briefing
vão a espinha aprovada, as respostas da fase 4, o fuso e, se houver, o caminho do material ou do
`.pptx`.

Passos:

1. Na pasta `<projeto>/deck`, crie a pasta da palestra, **uma vez só**:
   `npm run new -- <nome>` (PowerShell: `npm.cmd run new -- <nome>`). Se aparecer
   `talks/<nome> já existe` e foi você quem criou a pasta neste trabalho, continue nela; não crie
   outra com outro nome.
2. Na migração de um `.pptx`, extraia o conteúdo antes, na pasta `<projeto>`:
   - bash/zsh: `python3 .claude/skills/migrar-apresentacao/scripts/extrair_pptx.py "<arquivo.pptx>" "$HOME/talkinloop-extracao"`
   - PowerShell: `py .claude\skills\migrar-apresentacao\scripts\extrair_pptx.py "<arquivo.pptx>" "$HOME\talkinloop-extracao"`
   - Git Bash: `py .claude/skills/migrar-apresentacao/scripts/extrair_pptx.py "<arquivo.pptx>" "$HOME/talkinloop-extracao"`

   e use a seção 1 da skill para ler o `conteudo.json`. Se for gerar o PDF do original com o
   LibreOffice (seção 1 da skill), grave fora do projeto:
   `soffice --headless --convert-to pdf --outdir "$HOME/talkinloop-extracao" "<arquivo.pptx>"`
   (PowerShell: `--outdir "$HOME\talkinloop-extracao"`). Não copie o `.pptx` nem o PDF para dentro
   de `<projeto>`.
3. Da skill, siga só o que vem depois do bloco de comandos (a pasta já existe; não rode de novo
   `npm ci` nem `npm run new`): na skill nova, a lista de arquivos da seção "3. Montar"; na
   migração, as seções 3, 4 e 5. São eles: `deck.config.json`, `slides/index.tsx`, `ROTEIRO.md` e o
   campo `links` de cada slide.
4. Crie o arquivo `<projeto>/.env`, ao lado do `docker-compose.yml` e não dentro de `deck/`, com a
   ferramenta de editar arquivos, contendo só a linha `TALK=<nome>`. Pelo PowerShell, só assim:
   `Set-Content -Path '<projeto>\.env' -Value 'TALK=<nome>' -Encoding ascii`. Nunca com
   `echo ... > .env`, que no Windows grava num formato que o Docker não lê.
5. Confira, na pasta `<projeto>/deck`:
   - bash/zsh: `TALK=<nome> npm run typecheck`
   - PowerShell: `$env:TALK = '<nome>'; npm.cmd run typecheck`
6. Leia a saída. Ela precisa ter a linha `apresentação: talks/<nome> · roteiro: N slides` (se
   disser `talks/starter`, o `TALK` não valeu). O `N` precisa bater com o número de slides; na
   migração, com o número de slides que tinham nota no original. Não pode haver aviso de seção
   fora do padrão, de número sem slide nem de "sobrou ... da apresentação inicial". Corrija e rode
   de novo até sair limpo.

**Relatório:**

```
Pasta: deck/talks/<nome>
Slides: <N>, roteiro com <N> seções
Participação: <slide NN: votação | link | reação>, ...
Pendências [COMPLETAR]: <lista, ou "nenhuma">
Escolhas feitas: <tema, como resolveu pontos ambíguos>
.env: TALK=<nome>
typecheck: <ok | erro>
```

**Pronto quando:** o `typecheck` passa, a saída mostra `apresentação: talks/<nome>` com o
`roteiro: N slides` certo e nenhum aviso.

---

## Fase 6. Validar (subagente validação, sempre um novo)

Quem montou não valida. Use um subagente que não participou da fase 5.

**Briefing:** "Valide a palestra `<nome>` em `<projeto>`, como na fase 6 do guia salvo em
`<caminho do guia>`. O shell é `<bash/zsh ou PowerShell>`. Não corrija nada: devolva a lista de
problemas, slide por slide. A espinha aprovada vai junto."

1. Na pasta `<projeto>/deck`, gere as imagens do tema claro, com as variáveis na mesma linha:
   - bash/zsh: `NEXT_PUBLIC_QR_URL=https://example.com TALK=<nome> npm run png -- --tema=claro`
   - PowerShell: `$env:NEXT_PUBLIC_QR_URL = 'https://example.com'; $env:TALK = '<nome>'; npm.cmd run png -- --tema=claro`

   (com o Chromium do snap, no Linux, comece a linha com `CHROME_PATH=/snap/bin/chromium`).
2. Confira a saída: precisa ter `apresentação: talks/<nome>` e terminar com `N imagens em
   ...slides-png`, e não pode ter o aviso `sem QR:` (se tiver, o `NEXT_PUBLIC_QR_URL` não valeu).
   As imagens ficam em `<projeto>/deck/slides-png/` (`01.png`, `02.png`...). Abra cada uma, uma por
   uma, e confira os itens abaixo.
3. Gere de novo no tema escuro, o mesmo comando sem `-- --tema=claro`, confira a saída do mesmo
   jeito e abra as imagens outra vez. Cada geração apaga a anterior; o escuro fica por último
   porque é o que abre no telão.

Se você não consegue ver o conteúdo de imagens, não marque nenhum item visual: devolva "não
consigo ver imagens". Nunca escreva "nenhum problema" sem ter visto as imagens.

Para cada slide, nos dois temas:

- [ ] Nada cortado nas bordas.
- [ ] Nada embaixo do QR (canto inferior direito) nem da assinatura (canto inferior esquerdo).
- [ ] Nenhum texto da apresentação inicial: "O título da sua apresentação", "Seu Nome",
      "seu-site.com", "Nome do evento". O `example.com` ao lado do QR é o endereço de exemplo do
      comando acima, não é sobra.
- [ ] Nenhum parágrafo com mais de duas linhas; os limites de "Quanto cabe" do `AGENTS.md`
      respeitados.
- [ ] Texto legível.
- [ ] Uma ideia só, com um título que afirma.

Para a palestra inteira (lendo `deck/talks/<nome>/slides/index.tsx` e `ROTEIRO.md`):

- [ ] Os slides seguem a espinha aprovada, na mesma ordem.
- [ ] O primeiro slide tem `kind: "title"` e o último, `kind: "final"`.
- [ ] Os `minute` crescem e o último cabe na duração.
- [ ] Há pelo menos dois momentos de participação, e não estão todos no fim.
- [ ] Toda fonte citada está no campo `links` do slide em que aparece.
- [ ] O `ROTEIRO.md` tem uma seção `### NN · Título` para cada slide (na migração, para cada slide
      que tinha nota no original).
- [ ] As marcas `[COMPLETAR` estão listadas.

As imagens mostram tudo já revelado: passos, animações e a votação só aparecem com o deck rodando.

**Relatório:** primeira linha `Imagens vistas: <N de N, nos dois temas | não consigo ver imagens>`;
depois `slide NN: <problema> → <como corrigir>`, um por linha, ou "nenhum problema".

Se houver problemas, mande a lista para o subagente criação (fase 5), depois valide de novo com um
subagente novo. Depois de três voltas sem resolver, mostre à pessoa o que sobrou.

Quando a validação vier limpa (ou se o subagente não consegue ver imagens), mostre os slides à
pessoa: abra a pasta das imagens (macOS: `open "<projeto>/deck/slides-png"`; Linux:
`xdg-open "<projeto>/deck/slides-png"`; PowerShell: `explorer "<projeto>\deck\slides-png"`; Git
Bash: `explorer.exe "$(cygpath -w "<projeto>/deck/slides-png")"`) e pergunte se ela quer mudar algo.
Se o subagente não viu as imagens, peça que ela diga, slide a slide, o que está cortado, escondido
ou difícil de ler. Mudanças voltam para a fase 5 e passam de novo pela fase 6.

**Pronto quando:** a validação está limpa e a pessoa aprovou os slides; ou, se o subagente não vê
imagens ou se sobraram problemas depois de três voltas, a pessoa conferiu as imagens slide a slide e
aprovou mesmo assim (o que sobrou entra nas pendências da entrega).

---

## Fase 7. Subir e entregar (subagente execução, depois você)

### Sem Docker

Se a pessoa decidiu seguir sem Docker (fase 2), não faça os passos abaixo. Na pasta
`<projeto>/deck`, rode em segundo plano `TALK=<nome> npm run dev` (PowerShell:
`$env:TALK = '<nome>'; npm.cmd run dev`) e abra `http://localhost:3000/apresentador/` no navegador
dela. Explique que isso mostra os slides, mas sem plateia, sem QR e sem passador, e que para
apresentar falta subir num computador com Docker. Não diga "pronto": os itens do Docker entram como
pendências na entrega.

### Com Docker

**Briefing:** "Suba a palestra `<nome>` com o Docker, como na fase 7 do guia salvo em
`<caminho do guia>`. O shell é `<bash/zsh ou PowerShell>`. Confira que está no ar e devolva os
quatro links e o resultado das conferências."

1. Confira que o Docker está rodando com `docker info`. Se não estiver, abra (macOS:
   `open -a Docker`; PowerShell: `Start-Process "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"`;
   Git Bash: `powershell.exe -NoProfile -Command 'Start-Process "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"'`; Linux:
   `sudo systemctl start docker`) e espere `docker info` responder sem erro.
2. Na pasta `<projeto>`, rode `docker compose config` e confira que, em `args`, aparece
   `TALK: <nome>`. Se aparecer `starter`, o `.env` está errado ou no lugar errado (fase 5, passo 4).
3. Na pasta `<projeto>`: `docker compose up -d --build`. Na primeira vez demora de 5 a 15 minutos;
   avise a pessoa. Pronto quando sair com código 0.
4. Rode `docker compose logs app` a cada 10 segundos, por até 3 minutos, até aparecer um endereço
   `https://...trycloudflare.com` na linha `plateia` (ou `audience`, se a palestra estiver em
   inglês). O servidor imprime o bloco de links de novo quando o túnel fica pronto: use o **último**
   bloco. Duas linhas acima de `palco` (há uma linha em branco entre elas) vem o título da
   palestra, que é o `title` do `deck.config.json`. Se for `Título da sua apresentação`, subiu a
   apresentação inicial: corrija o `.env` e rode o passo 3 de novo. O bloco tem quatro links:
   - **palco** (`stage`): `http://localhost:8080/apresentador/?token=...`
   - **plateia** (`audience`): `https://<palavras>.trycloudflare.com`
   - **passador** (`remote`): `https://<palavras>.trycloudflare.com/apresentador/remoto/?token=...`
   - **métricas** (`metrics`): `http://localhost:8080/apresentador/metricas`
5. Confira que está no ar (no PowerShell, `curl.exe` no lugar de `curl` e `NUL` no lugar de
   `/dev/null`):
   - o endereço da plateia responde 200: `curl -s -o /dev/null -w "%{http_code}" <plateia>`. Um
     túnel recém-criado pode levar alguns segundos para responder: se não vier 200, espere 30
     segundos e tente de novo, até 5 vezes;
   - o palco sem token responde 401: `curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/apresentador/`
     (com outra porta no `.env`, use a porta dela).
6. Devolva os quatro links, o título que apareceu no bloco e o resultado das duas conferências.

Depois, você (agente principal):

1. Abra o link do palco no navegador da pessoa (macOS: `open "<palco>"`; Linux: `xdg-open "<palco>"`;
   PowerShell: `Start-Process "<palco>"`; Git Bash: `powershell.exe -NoProfile -Command "Start-Process '<palco>'"`)
   e peça que ela confirme que vê o primeiro slide da palestra dela, com o QR da plateia.
2. Gere uma imagem com o QR do passador, fora da pasta do projeto, e abra para ela escanear com a
   câmera do celular. Na pasta `<projeto>/deck` (é lá que está a biblioteca `qrcode`):
   - bash/zsh: `node -e "require('qrcode').toFile(process.argv[1], process.argv[2])" "$HOME/passador-qr.png" "<passador>"`
   - PowerShell: `node -e "require('qrcode').toFile(process.argv[1], process.argv[2])" "$HOME\passador-qr.png" "<passador>"`

   Abra a imagem: macOS `open "$HOME/passador-qr.png"`; Linux `xdg-open "$HOME/passador-qr.png"`;
   PowerShell `Start-Process "$HOME\passador-qr.png"`; Git Bash
   `explorer.exe "$(cygpath -w "$HOME/passador-qr.png")"`. Quando ela disser que escaneou e
   conseguiu passar um slide pelo celular, apague o arquivo (bash/zsh: `rm "$HOME/passador-qr.png"`;
   PowerShell: `Remove-Item "$HOME\passador-qr.png"`).
3. Mande a entrega, no formato abaixo.

**Entrega:**

```
Sua palestra "<título>" está no ar no Talk in Loop.

No notebook ligado ao projetor: o link do palco, que já abri no seu navegador.
  <palco>
  Esse link e o do passador comandam os slides: não mostre no telão nem mande para ninguém.

No seu celular: o passador, que você abriu pelo QR. Tem o roteiro, o cronômetro e o ponteiro.

A plateia: entra pelo QR que aparece nos slides. Não precisa instalar nada.

Teclas no palco: ← → ou espaço passam os slides, P abre e fecha a votação, N mostra as notas,
O a visão geral, F a tela cheia, T troca o tema e B deixa a tela preta.

Depois da palestra: as métricas (pico de gente, reações, votos e cliques nos links) abrem no
mesmo navegador em que você abriu o palco:
  <métricas>

Pendências para completar antes do evento: <lista de [COMPLETAR], ou "nenhuma">

Para desligar: na pasta talkinloop, rode `docker compose down` (ou me peça).

Para subir de novo outro dia, por exemplo no dia do evento: abra o Docker Desktop e, na pasta
talkinloop, rode `docker compose up -d` (ou me peça); se algum slide mudou, `docker compose up -d --build`.
O endereço da plateia e o link do passador mudam a cada subida. O QR dos slides acompanha sozinho,
mas o passador do celular não: peça o novo QR do passador para mim (ou veja a linha "passador" no
fim de `docker compose logs app`). O link do palco continua o mesmo.

Para ensaiar: abra o palco, ligue o passador e fale com o cronômetro na mão.
```

**Lista de conferência final** (todos verdadeiros antes de dizer "pronto"):

- [ ] A pessoa confirmou que é o computador dela, e a internet e a escrita funcionaram (fase 0).
- [ ] Git, Node.js 22.18+, npm, Docker rodando e um navegador: conferidos com comando (fases 1 e 2).
- [ ] `git -C "<projeto>" status --porcelain` mostra só `?? deck/talks/<nome>/` (nada do motor nem
      das dependências mudou; o `.env` e os arquivos gerados não aparecem porque o projeto os ignora).
- [ ] O `typecheck` passou com `apresentação: talks/<nome>` e o `roteiro: N slides` certo (fase 5).
- [ ] A validação está limpa nos dois temas (ou a pessoa conferiu as imagens e aprovou o que
      sobrou, que está nas pendências), e a pessoa aprovou os slides (fase 6).
- [ ] `docker compose config` mostra `TALK: <nome>`.
- [ ] `docker compose up -d --build` está rodando; o título no bloco de links é o da palestra; a
      plateia responde 200 e o palco sem token, 401.
- [ ] A pessoa viu o primeiro slide no navegador e passou um slide pelo celular.
- [ ] A imagem `passador-qr.png` foi apagada.
- [ ] A entrega foi enviada, com as pendências.

---

## Se for preciso reiniciar

Instalar o WSL, o Docker ou mudar o grupo do Docker no Linux pode pedir para reiniciar o computador
ou sair da sessão, e isso fecha o agente. Antes, diga:

> Depois de reiniciar, abra o agente de novo e cole o mesmo pedido. Eu confiro o que já está pronto
> e continuo de onde parei.

Ao recomeçar, as fases 0 a 3 podem ser repetidas sem estrago: o que já está instalado aparece na
fase 1 e o projeto já baixado só é atualizado na fase 3. Se `<projeto>/deck/talks/` tiver uma pasta
além da `starter`, pergunte se é a palestra que vocês estavam montando e continue dela.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| `node`, `git`, `npm` ou `docker` "não encontrado" logo depois de instalar | o PATH da ferramenta é antigo: use o início de comando da seção "Depois de instalar: o PATH" (fase 2) |
| `npm.ps1 não pode ser carregado` ou `running scripts is disabled` | use `npm.cmd` no lugar de `npm`; não mude a política de execução do Windows |
| `node --version` mostra uma versão abaixo de 22.18 | instale de novo pela fase 2 |
| `Cannot connect to the Docker daemon` ou `error during connect` | o Docker está fechado: abra (fase 7, passo 1) e espere |
| Windows: erro de WSL ao abrir o Docker | `wsl --update` e reiniciar o computador |
| Docker Desktop diz que a virtualização está desligada | é uma opção da BIOS do computador; explique isso e ajude a pessoa a achar como ligar no modelo dela |
| Linux: `permission denied` em `docker.sock` | falta o `usermod` da fase 2, ou sair e entrar de novo na sessão (até lá, `sg docker -c "<comando>"`) |
| `port is already allocated` ou `ports are not available` (porta 8080 ocupada) | acrescente a linha `PORT=8081` no `.env`, suba de novo e use 8081 no lugar de 8080 nos links e no teste do 401 |
| A saída diz `apresentação: talks/starter` | o `TALK` não valeu: ponha `TALK=<nome>` na mesma linha do comando (fase 5, passo 5) |
| `npm run png`: aviso `sem QR:` | o `NEXT_PUBLIC_QR_URL` não valeu: ponha na mesma linha do comando (fase 6, passo 1) |
| `npm run png`: "não achei Chrome nem Edge" | instale um navegador (fase 2) ou ponha `CHROME_PATH=<caminho do executável>` na mesma linha |
| `npm run png`: "o navegador não gerou a imagem do slide 1" | feche o navegador, se estiver aberto, e rode de novo; se repetir, aponte `CHROME_PATH` para um Chrome ou Edge instalado pelo jeito oficial (fase 2), não um baixado avulso |
| `talks/<nome> já existe` | se você criou a pasta neste trabalho, continue nela; se é de antes, pergunte à pessoa se continua nela ou escolhe outro nome, e use o mesmo `<nome>` no `.env` e em todos os comandos |
| Erro de `typecheck` | corrija em `deck/talks/<nome>/slides/index.tsx`, seguindo o `AGENTS.md`; nunca no motor |
| O endereço `trycloudflare.com` não aparece | veja `docker compose logs tunnel`; rede de empresa ou de evento pode bloquear o Cloudflare: teste no roteador do celular |
| A sala é grande (mais de 200 pessoas) ou precisa de endereço fixo | o túnel rápido tem limite; o túnel nomeado está explicado no `.env.example` do projeto |

<!-- fim do guia -->

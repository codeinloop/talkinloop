const $ = (id) => document.getElementById(id);
const lang = document.documentElement.lang === "en" ? "en" : "pt";

// os textos que mudam com a demonstração; o resto está escrito em cada página
const TEXT = {
  pt: { openPoll: "Abrir votação", closePoll: "Fechar votação", hint: "Toque numa reação aqui embaixo e olhe para o telão.", hintPoll: "A votação abriu: escolha.", hintVoted: "Contado. Dá para mudar de ideia.", copy: "Copiar os comandos", copyPrompt: "Copiar o pedido", copied: "Copiado" },
  en: { openPoll: "Open poll", closePoll: "Close poll", hint: "Tap a reaction down here and look at the big screen.", hintPoll: "The poll is open: pick one.", hintVoted: "Counted. You can change your mind.", copy: "Copy the commands", copyPrompt: "Copy the request", copied: "Copied" },
};
const t = (k) => TEXT[lang][k];

// ---- a demonstração
// a página em inglês fica em /en/: o caminho das imagens sai do HTML de cada página
const ASSETS = $("slide").getAttribute("src").replace(/[^/]*$/, "");
const SLIDES = [
  { file: "slide-titulo", pt: "Título", en: "Title" },
  { file: "slide-cartoes", pt: "Cartões", en: "Cards" },
  { file: "slide-etapas", pt: "Etapas", en: "Steps" },
  { file: "slide-numeros", pt: "Números", en: "Numbers" },
];
const state = { slide: 0, open: false, up: 0, down: 0, mine: null };

function render() {
  const s = SLIDES[state.slide];
  $("slide").src = `${ASSETS}${s.file}.webp`;
  $("now").textContent = s[lang];
  $("poll").textContent = t(state.open ? "closePoll" : "openPoll");
  $("poll").setAttribute("aria-pressed", String(state.open));
  $("score").hidden = !state.open;
  $("vote").hidden = !state.open;
  $("up").textContent = state.up;
  $("down").textContent = state.down;
  const votes = state.up + state.down;
  $("bar").classList.toggle("empty", !votes);
  $("bar").firstElementChild.style.width = (votes ? Math.round((state.up / votes) * 100) : 50) + "%";
  document.querySelectorAll("#vote button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.choice === state.mine)));
  $("hint").textContent = t(!state.open ? "hint" : state.mine ? "hintVoted" : "hintPoll");
}

$("next").addEventListener("click", () => { state.slide = (state.slide + 1) % SLIDES.length; render(); });
$("prev").addEventListener("click", () => { state.slide = (state.slide + SLIDES.length - 1) % SLIDES.length; render(); });
$("poll").addEventListener("click", () => {
  state.open = !state.open;
  if (state.open) { state.up = 0; state.down = 0; state.mine = null; }
  render();
});
document.querySelectorAll("#vote button").forEach((b) => b.addEventListener("click", () => {
  if (state.mine === b.dataset.choice) return;
  if (state.mine) state[state.mine]--;
  state.mine = b.dataset.choice;
  state[state.mine]++;
  render();
}));

function fly(emoji) {
  const rise = $("rise");
  if (rise.childElementCount > 28) return;
  const el = document.createElement("span");
  el.textContent = emoji;
  el.style.left = 6 + Math.random() * 84 + "%";
  el.style.animationDelay = Math.random() * 180 + "ms";
  rise.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}
document.querySelectorAll("#reactions button").forEach((b) => b.addEventListener("click", () => { fly(b.textContent); fly(b.textContent); }));

// uma salva de palmas quando a demonstração entra na tela, uma vez só
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
new IntersectionObserver((entries, io) => {
  if (!entries[0].isIntersecting) return;
  io.disconnect();
  if (calm) return;
  ["👏", "👏", "❤️", "👏", "🔥", "👏"].forEach((e, i) => setTimeout(() => fly(e), 500 + i * 260));
}, { threshold: 0.4 }).observe($("demo"));

async function copy(button, key, value) {
  try { await navigator.clipboard.writeText(value); button.textContent = t("copied"); setTimeout(() => { button.textContent = t(key); }, 1600); } catch {}
}
$("copy").addEventListener("click", () => copy($("copy"), "copy", "git clone https://github.com/codeinloop/talkinloop\ncd talkinloop\ndocker compose up --build\n"));
$("copyPrompt").addEventListener("click", () => copy($("copyPrompt"), "copyPrompt", $("prompt").textContent.trim() + "\n"));

// quem chega pelo celular, no meio de uma palestra, não vai rodar Docker agora: manda o link para depois
if (navigator.share && matchMedia("(pointer: coarse)").matches) {
  $("share").hidden = false;
  $("share").addEventListener("click", () => { navigator.share({ title: "Talk in Loop", url: document.querySelector('link[rel="canonical"]').href }).catch(() => {}); });
}

// as estrelas só aparecem quando já ajudam a decidir
fetch("https://api.github.com/repos/codeinloop/talkinloop").then((r) => (r.ok ? r.json() : null)).then((repo) => {
  if (!repo || !(repo.stargazers_count >= 25)) return;
  document.querySelectorAll("[data-stars]").forEach((el) => { el.textContent = "★ " + repo.stargazers_count; el.hidden = false; });
}).catch(() => {});

// os outros slides da demonstração, para a troca não piscar
addEventListener("load", () => SLIDES.slice(1).forEach((s) => { new Image().src = `${ASSETS}${s.file}.webp`; }));

render();

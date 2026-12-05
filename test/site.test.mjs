// Checks what search engines and AI crawlers read from the landing page in site/.
// Run with `node --test test/`; no dependencies.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = fileURLToPath(new URL("../site/", import.meta.url));
const ORIGIN = "https://talkinloop.codeinloop.com.br";
const PAGES = [
  { file: "index.html", url: `${ORIGIN}/`, lang: "pt-BR", locale: "pt_BR" },
  { file: "en/index.html", url: `${ORIGIN}/en/`, lang: "en", locale: "en_US" },
];
const ALTERNATES = { "pt-BR": `${ORIGIN}/`, en: `${ORIGIN}/en/`, "x-default": `${ORIGIN}/` };
const SIGNAL = "search=yes, ai-input=yes, ai-train=no";
const GUIDE = `${ORIGIN}/agente.md`;
const REPO = fileURLToPath(new URL("../", import.meta.url));
const SEARCH_BOTS = ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "ChatGPT-User", "Claude-User", "Perplexity-User"];
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "Amazonbot", "Meta-ExternalAgent"];

const read = (file) => readFileSync(join(SITE, file), "utf8");
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map((m) => attrs(m[0]));
const text = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const meta = (html, key) => tags(html, "meta").find((m) => m.property === key || m.name === key)?.content;

// Path inside site/ for a URL of the site or a reference relative to `fromFile`.
function fileFor(ref, fromFile) {
  let path = ref.startsWith(ORIGIN) ? ref.slice(ORIGIN.length + 1) : posix.join(posix.dirname(fromFile), ref);
  path = path.replace(/[?#].*$/, "");
  if (path === "" || path === "." || path.endsWith("/")) path += "index.html";
  return path;
}
const exists = (path) => existsSync(join(SITE, path)) && statSync(join(SITE, path)).isFile();

function robotsGroups(robots) {
  const groups = [];
  let current = null;
  let lastWasAgent = false;
  for (const raw of robots.split("\n")) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const at = line.indexOf(":");
    const key = line.slice(0, at).trim().toLowerCase();
    const value = line.slice(at + 1).trim();
    if (key === "user-agent") {
      if (!lastWasAgent) groups.push((current = { agents: [], rules: [] }));
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (current && ["allow", "disallow", "content-signal"].includes(key)) current.rules.push([key, value]);
  }
  return groups;
}

test("robots.txt points to the sitemap", () => {
  assert.match(read("robots.txt"), new RegExp(`^Sitemap: ${ORIGIN}/sitemap\\.xml$`, "m"));
});

test("robots.txt lets search engines and AI search in, with the content signal", () => {
  const groups = robotsGroups(read("robots.txt"));
  const star = groups.find((g) => g.agents.includes("*"));
  assert.ok(star, "no User-agent: * group");
  for (const agent of ["*", ...SEARCH_BOTS]) {
    const group = groups.find((g) => g.agents.includes(agent.toLowerCase()));
    assert.ok(group, `no explicit group for ${agent}`);
    assert.deepEqual(group.rules.filter(([k]) => k === "allow"), [["allow", "/"]], agent);
    assert.ok(!group.rules.some(([k, v]) => k === "disallow" && v === "/"), `${agent} is disallowed`);
    assert.ok(group.rules.some(([k, v]) => k === "content-signal" && v === SIGNAL), `${agent} has no Content-Signal`);
  }
});

test("robots.txt keeps AI training crawlers out", () => {
  const groups = robotsGroups(read("robots.txt"));
  for (const agent of TRAINING_BOTS) {
    const group = groups.find((g) => g.agents.includes(agent.toLowerCase()));
    assert.ok(group, `no explicit group for ${agent}`);
    assert.deepEqual(group.rules.filter(([k]) => k !== "content-signal"), [["disallow", "/"]], agent);
  }
});

test("sitemap.xml lists every page with its language alternates", () => {
  const sitemap = read("sitemap.xml");
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  assert.deepEqual(urls.map((u) => u.match(/<loc>(.*?)<\/loc>/)[1]), PAGES.map((p) => p.url));
  for (const url of urls) {
    assert.match(url, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    const links = tags(url, "xhtml:link");
    assert.deepEqual(Object.fromEntries(links.map((l) => [l.hreflang, l.href])), ALTERNATES);
  }
});

for (const page of PAGES) {
  const load = () => {
    const html = read(page.file);
    return { html, links: tags(html, "link") };
  };

  test(`${page.file}: language, canonical and hreflang`, () => {
    const { html, links } = load();
    assert.equal(attrs(html.match(/<html\b[^>]*>/)[0]).lang, page.lang);
    assert.deepEqual(links.filter((l) => l.rel === "canonical").map((l) => l.href), [page.url]);
    const alternates = links.filter((l) => l.rel === "alternate" && l.hreflang);
    assert.deepEqual(Object.fromEntries(alternates.map((l) => [l.hreflang, l.href])), ALTERNATES);
  });

  test(`${page.file}: the text is in the page, not swapped in by JavaScript`, () => {
    const { html, links } = load();
    assert.doesNotMatch(html, /data-i18n/);
    assert.ok(text(html.match(/<h1\b[\s\S]*?<\/h1>/)[0]).length > 10);
  });

  test(`${page.file}: title, description and link preview`, () => {
    const { html, links } = load();
    assert.ok(text(html.match(/<title>([\s\S]*?)<\/title>/)[1]).length >= 20);
    const description = meta(html, "description");
    assert.ok(description && description.length >= 70 && description.length <= 160, `description: ${description?.length}`);
    assert.equal(meta(html, "og:url"), page.url);
    assert.equal(meta(html, "og:locale"), page.locale);
    const image = meta(html, "og:image");
    assert.ok(image.startsWith(`${ORIGIN}/`) && exists(fileFor(image)), `og:image ${image}`);
    assert.equal(meta(html, "og:image:width"), "1200");
    assert.equal(meta(html, "og:image:height"), "630");
    assert.ok(meta(html, "og:image:alt"));
  });

  test(`${page.file}: structured data matches the page`, () => {
    const { html, links } = load();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.equal(blocks.length, 1);
    const graph = JSON.parse(blocks[0][1])["@graph"];
    const byType = (type) => graph.find((n) => n["@type"] === type);
    for (const type of ["WebSite", "WebPage", "SoftwareApplication", "Person", "FAQPage"]) assert.ok(byType(type), type);
    assert.equal(byType("WebPage").url, page.url);
    assert.equal(byType("WebPage").inLanguage, page.lang);
    const summaries = [...html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((m) => text(m[1]));
    assert.ok(summaries.length > 0);
    assert.deepEqual(byType("FAQPage").mainEntity.map((q) => q.name), summaries);
  });

  test(`${page.file}: a Markdown version for agents`, () => {
    const { html, links } = load();
    const md = links.find((l) => l.rel === "alternate" && l.type === "text/markdown");
    assert.ok(md, "no text/markdown alternate");
    const mdFile = fileFor(md.href, page.file);
    assert.ok(exists(mdFile), mdFile);
    const body = read(mdFile);
    assert.match(body, /^# \S/);
    for (const [, q] of html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)) assert.ok(body.includes(text(q)), `${mdFile} misses: ${text(q)}`);
    const described = links.find((l) => l.rel === "describedby");
    assert.ok(described && exists(fileFor(described.href, page.file)), "describedby");
  });

  test(`${page.file}: every local file it references exists`, () => {
    const { html, links } = load();
    const refs = [...tags(html, "link").map((l) => l.href), ...tags(html, "a").map((a) => a.href), ...tags(html, "img").map((i) => i.src), ...tags(html, "script").map((s) => s.src)];
    const local = refs.filter((r) => r && !/^(https?:|mailto:|data:|#)/.test(r));
    assert.ok(local.length > 0);
    for (const ref of local) assert.ok(exists(fileFor(ref, page.file)), `${ref} from ${page.file}`);
    for (const ref of refs.filter((r) => r?.startsWith(`${ORIGIN}/`))) assert.ok(exists(fileFor(ref)), ref);
  });

  test(`${page.file}: the prompt for an AI agent is short, points to the guide and is in the Markdown copy`, () => {
    const { html } = load();
    const block = html.match(/<div class="term" id="prompt">([\s\S]*?)<\/div>/);
    assert.ok(block, "no #prompt");
    assert.match(html, /<button type="button" id="copyPrompt">/);
    const prompt = block[1].trim();
    assert.doesNotMatch(prompt, /<|&/, "the prompt is copied as text: no markup");
    assert.ok(prompt.length <= 600, `the details go in the guide, not in the prompt (${prompt.length} chars)`);
    assert.ok(prompt.includes(GUIDE), "the prompt does not point to the guide");
    assert.match(prompt, /curl -fsSL/);
    assert.match(prompt, /curl\.exe -fsSL/);
    assert.ok(read(page.file.replace(/index\.html$/, "index.md")).includes(prompt), "the Markdown copy has another prompt");
  });

  test(`${page.file}: icons`, () => {
    const { html, links } = load();
    for (const rel of ["icon", "apple-touch-icon"]) {
      const icon = links.find((l) => l.rel === rel);
      assert.ok(icon && exists(fileFor(icon.href, page.file)), rel);
    }
  });
}

test("favicon.ico answers the browsers that ask for it without reading the page", () => {
  const ico = readFileSync(join(SITE, "favicon.ico"));
  assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0]);
});

test("llms.txt summarizes the project and links to files that exist", () => {
  const llms = read("llms.txt");
  assert.match(llms, /^# Talk in Loop\n\n> \S/);
  const own = [...llms.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]).filter((u) => u.startsWith(`${ORIGIN}/`));
  assert.ok(own.length >= 2);
  for (const url of own) assert.ok(exists(fileFor(url)), url);
});

// The guide is read raw (curl) by agents that copy commands from it: everything it cites must exist.
test("the agent guide cites only npm scripts, files and skills that exist", () => {
  const guide = read("agente.md");
  assert.match(guide, /^# Talk in Loop/);
  assert.ok(guide.includes(`curl -fsSL ${GUIDE}`), "the guide tells how to download itself");
  const scripts = JSON.parse(readFileSync(join(REPO, "deck/package.json"), "utf8")).scripts;
  const used = [...new Set([...guide.matchAll(/npm run (\w[\w:-]*)/g)].map((m) => m[1]))];
  assert.ok(used.length >= 4, `npm scripts: ${used}`);
  for (const name of used) assert.ok(name in scripts, `npm run ${name} is not a deck script`);
  for (const path of ["AGENTS.md", ".claude/skills/nova-apresentacao/SKILL.md", ".claude/skills/migrar-apresentacao/SKILL.md", "deck/talks/starter", "docker-compose.yml", ".env.example"]) {
    assert.ok(guide.includes(path.replace(/\/SKILL\.md$/, "")), `the guide does not mention ${path}`);
    assert.ok(existsSync(join(REPO, path)), `${path} does not exist`);
  }
  for (const [, skill] of guide.matchAll(/\.claude\/skills\/([\w-]+)/g)) assert.ok(existsSync(join(REPO, ".claude/skills", skill, "SKILL.md")), skill);
  assert.doesNotMatch(guide, /\\\|/, "an escaped pipe would be copied with the backslash");
});

test("llms.txt points agents to the guide", () => {
  assert.ok(read("llms.txt").includes(`](${GUIDE})`));
});

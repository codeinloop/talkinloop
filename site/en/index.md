# Talk in Loop: the audience joins the talk from their phones

> Open source slides for people who give talks. People scan the QR code on the slide, react, vote and get the links you mention, in real time. You drive the slides from your phone, with the script and the timer in your hand.

Free and open source. No account for you, no sign-up for the audience. All you need is Docker.

- Site: https://talkinloop.codeinloop.com.br/en/
- Code: https://github.com/codeinloop/talkinloop
- [Português](https://talkinloop.codeinloop.com.br/)

## Not a terminal person? Ask an agent

Paste the request below into an AI agent that runs commands on your computer, such as Claude Code (also in the Claude desktop app), Codex or Cursor. It installs whatever is missing, always with your permission, and builds the talk with you.

```text
I want to make a presentation with Talk in Loop (https://github.com/codeinloop/talkinloop). I can't code: do each step for me and talk to me in plain English, even though the project's guides are in Portuguese.

1. Find out whether my computer runs Windows, macOS or Linux and check whether I have Git, Node.js 22.18 or newer, Docker, and Chrome or Edge. Install whatever is missing the official way for my system. Before each install, tell me what you are installing and why, and let me know when I need to type my password, click something on screen or restart the computer.
2. Download the project to a folder that is easy to find, read AGENTS.md and follow the skill in .claude/skills/nova-apresentacao. If I already have slides, use .claude/skills/migrar-apresentacao instead.
3. Ask me what the skill asks for (topic, audience, length, the one sentence the audience should take home) and whether I have an outline, an article or a slide file to reuse.
4. Render the slides as images, check that nothing is cut off and show them to me.
5. Start the presentation with Docker and explain which link I open on the laptop connected to the projector, which address the audience uses and how I change slides from my phone. Remind me that the link with the token is mine alone and must never appear on the big screen.
```

## The phone is already in the audience's hand

Today it competes with you. Here it becomes part of the talk.

| Today | With Talk in Loop |
|---|---|
| “Any questions?” and the room goes quiet. | The room answers 👍 or 👎 in seconds. You ask out loud, on any slide, and the score shows on the big screen. |
| People taking photos of the slide to get a link. | The link lands on each person's phone. It shows up when you reach the slide and stays there until the talk ends. |
| You cannot tell if the room is with you. | Reactions float up on the big screen right away. Afterwards, the metrics show which slides moved the room and which links were opened. |
| A polling tool in another tab. | The interaction lives inside the deck itself. No tab to switch to, no account to create, no plan to pay for. |

- **200** phones reacting at the same time in the load test, without choking the big screen.
- **4/s** is the most messages each phone receives: reactions travel in batches.
- **0** accounts to create. Not for you, not for the audience.

## Three screens, one for each person

These are captures of the product running, untouched.

- **The big screen.** The slides, the reactions floating up and the poll score while it is open. It runs on localhost: no dependency on the venue's internet.
- **The audience.** Joins through the QR code, nothing to install. Reacts, votes and opens the links on the slide.
- **The presenter.** Script, timer, pointer and the next button, all with one hand.

## From clone to stage in three steps

You need Git and Docker. No account anywhere, no domain.

```bash
git clone https://github.com/codeinloop/talkinloop
cd talkinloop
docker compose up --build
```

1. **Clone and start.** It starts the server with the slides inside and opens a free Cloudflare tunnel.
2. **Open the stage link.** On the laptop connected to the projector. The audience QR code shows up on the slides by itself.
3. **Point your phone at the terminal.** The QR code printed there opens the remote. Whoever has that link controls the slides.

What starts is the starter talk, with one slide for each feature. For your own, `npm run new -- my-talk` copies that base, or a coding agent migrates your PowerPoint. [The steps are in the README.](https://github.com/codeinloop/talkinloop#make-your-own-talk)

## What comes with it

- **Reactions on the big screen.** You choose the emojis. An optional bot claps when the room goes quiet.
- **A poll on any slide.** You ask out loud, the room answers 👍 or 👎, one vote per phone.
- **Links per slide.** Every source you mention shows up on the audience's phones right away, and stays there.
- **The screen on the phone.** For people far from the big screen: the current slide goes to the phone, with zoom.
- **A remote with a pointer.** Drag your finger on the preview and a laser, or a spotlight, shows on the big screen.
- **Metrics afterwards.** Peak audience, reactions per slide, votes and clicks on each link. No personal data stored.
- **Theme without touching CSS.** Colors and fonts in a config file, with light and dark themes.
- **Bring your own deck.** A skill for coding agents migrates PowerPoint, Google Slides and Keynote, speaker notes included.
- **Slides in React.** Ready-made blocks for lists, cards, steps, numbers, code and video. Exports to PDF.
- **Portuguese and English.** The audience and remote interfaces follow the language of the talk.

## Before you go on stage (FAQ)

### Do I have to redo my slides?

Not from scratch. The repository ships a skill for coding agents that migrates PowerPoint, Google Slides, Keynote, PDF, reveal.js and Markdown, speaker notes included. It rewrites the content with the blocks used here; it does not copy the old layout box by box.

### Do I need to know React?

The slides are a TSX file, but you build them from ready-made blocks: lists, cards, steps, numbers, code and video. Colors and fonts live in a config file. If you prefer, a coding agent writes the slides from your outline.

### What if the venue's internet drops?

You keep presenting. Slides and videos come from your laptop, on localhost; only the audience stops reacting until the network is back. A phone hotspot works as plan B.

### Can it handle a large room?

The Cloudflare Quick Tunnel takes 200 requests at once and changes address every time it starts. For a large room or a fixed address, the same command takes a named tunnel, on your own domain. [This video explains how the tunnel works](https://youtu.be/mKwYfgOIAYg) (in Portuguese).

### Can someone in the audience mess with my slides?

No. The audience page only reacts, votes and opens links. Changing slides, opening a poll and reading the metrics require the link with the token, which only shows in your terminal. So keep the terminal off the big screen.

### Does the audience have to install anything or sign up?

No. It is a web page that opens from the QR code. No personal data is stored: the one-vote rule uses a random id kept in the browser, and the IP is not recorded.

### How much does it cost?

Nothing. The code is AGPL-3.0 and runs on your laptop. Your slides are yours, under any license you want.

## Created by Danilo Dorgam, from Code in Loop

It was born for a talk at DevOpsDays Brasília 2026 and became an open project because people asked. I write and record about development, DevOps and homelab, in Portuguese. If you present with it, let me know.

- [Code in Loop](https://codeinloop.com.br/links): all links
- [YouTube](https://www.youtube.com/@codeinloopbr): @codeinloopbr
- [Instagram](https://www.instagram.com/danilodorgam): @danilodorgam
- [LinkedIn](https://www.linkedin.com/in/danilodorgam/): Danilo Dorgam

Code under AGPL-3.0. Your slides are yours, under any license.

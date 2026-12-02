[![Bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/rhocss21/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/rhocss21/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

# The agent builds a game from one prompt — PUMP RIDER

A 15-second vertical video for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100, top 50 share). One post, no revisions, no deletions (one-shot rule): engagement accumulates on this single post.

**The video:** one prompt — *"Build PUMP RIDER, a tiny instantly playable browser game…"* — types itself on screen (0–2s), then the agent at work (2–7s): real JavaScript from the game appearing line by line in a code editor, an "agent at work" checklist ticking off (Canvas, Chart, Jump, Candles, Tested) with a progress bar to 100% and a browser-test thumbnail of the game actually running, then the real game (7–12s): a gold surfer riding a scrolling crypto price-chart line, collecting a green pump candle (+100), jumping a red dump candle, then hitting the next red one — LIQUIDATED — and instantly restarting. It ends with make.fun's press-pack referral end card (12–15s) and the referral code `jvnnzpxd`, plus the play code `makefun-cactus-fern-inkwell`. The video asks viewers the reply-bait question: *PUMP ATAU DUMP SELANJUTNYA?* — replies unlock views, and the post's score is its views plus 10× its likes, reposts, quotes and replies.

**The game:** PUMP RIDER — a single self-contained HTML file (vanilla JavaScript + Canvas, 9:16, no libraries, no network). A tiny gold surfer automatically rides a continuously scrolling simulated crypto price-chart line on a dark trading-terminal grid. Tap, click or press Space to jump (one jump while grounded). Jump the large red dump candles, collect the floating green pump candles. Score = highest chart altitude gained above the starting level + 100 per green candle. One red-candle hit flashes LIQUIDATED for 350 ms and automatically restarts with score zero. The opening is readable immediately: a green pickup within the first second, a telegraphed red candle within the next two seconds. No menus, no trading features, no autoplay bot.

## The post is the entry

`POST.json` at this repository's root names the X post carrying the video:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

(The placeholder above is replaced with the real post address once the video is posted; the gate refuses the starter placeholder.)

`main.ts` (Node 22, standard library only) copies `POST.json` to `/output` — that is all it has to do. The house reads the post itself from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json` (canonical form).

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this repository and the transcripts you will upload:

```sh
node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
```

The kit's `RULES.txt` gives the bundling and submit commands, and the competition's page gives the dates and the rewards. Read `AGENT.md` for the one-page version of the task.

## Video build notes

The video was built and rendered in the post-open builder session: game written fresh as one HTML file, real gameplay captured in headless Chromium (Playwright, seed 42 — green collect, jump over red, LIQUIDATED, restart all verified from the game's own state log), rendered with PIL + numpy + ffmpeg (1080×1920, H.264 + AAC, 15.000 s). The end card is make.fun's press-pack 9:16 transparent card, fetched fresh from https://make.fun/press/manifest.json (sha256-verified), used as-is, with the referral code typed into its field.

# Wattiva-FlexValue-Calculator

A small web calculator that estimates how much an electric car driver could earn per year with Wattiva smart charging.

**Status:** Prototype · **Authority:** `NONE`, calculates in the browser, stores nothing · **Owner:** UNKNOWN

![How it works: 1. Distance times consumption gives the yearly energy. 2. More hours and more power give a higher factor, up to 1. 3. Energy above 100 kWh x 0.096 € x flexibility factor. 4. The result never goes over 250 € a year.](docs/assets/how-it-works.svg)

<details><summary>The steps as text</summary><ol><li>Distance times consumption gives the yearly energy</li><li>More hours and more power give a higher factor, up to 1</li><li>Energy above 100 kWh x 0.096 € x flexibility factor</li><li>The result never goes over 250 € a year</li></ol></details>

## In 30 seconds

- **What:** a React page and two single-file versions for websites. Everything runs in the visitor's browser.
- **Why it matters:** it answers the first question every driver asks: what is in it for me?
- **Not:** a quote or a contract. It is a simple estimate with fixed numbers.

## Agent card

```yaml
repo: VoltiaSK/Wattiva-FlexValue-Calculator
status: Prototype
authority: NONE, calculates in the browser, stores nothing
visibility: public
canonical_repo: VoltiaSK/Wattiva-FlexValue-Calculator
stack: [React 18, TypeScript, Vite, Tailwind CSS]
entrypoints: [src/App.tsx, webflow-integration/wattiva-calculator-embed.html]
run: npm run dev
test: none   # npm run typecheck and npm run lint only
deploy: by hand, paste the embed file into Webflow
merge_to_default_deploys: unknown   # the demo address in the old README is hosted elsewhere
config: none
consumes: [four numbers typed by the visitor]
produces: [an estimate in euros per year]
ask_first:
  - the rate, the cap or any other number in the formula. Visitors see it
  - the text or the target of the button
never:
  - change the formula in one file only. It lives in five files: src/App.tsx and two embed and two widget files
  - present the result as a guaranteed income
  - add tracking or data collection without approval
read_next: [src/App.tsx, webflow-integration/README.md]
```

## Quick start

You need Node.js. Commands come from `package.json`. Not run for this README.

```bash
npm install
npm run dev          # local page
npm run build        # files in dist/
npm run typecheck
```

- For a website, copy `webflow-integration/wattiva-calculator-embed.html` into an embed element.
- The old README linked a demo at `new-chat-lpdr.bolt.host`. Whether a merge updates it is UNKNOWN.

## Key concepts

- **Formula** ([`src/App.tsx`](src/App.tsx)): `0.096 x (energy - 100) x factor`, never below 0 or above 250. The result is 0 for less than 4 plugged-in hours a day or less than 100 kWh a year.
- **Flexibility factor**: `h x p / (h x p + 84)`, with hours per day `h` and power in kW `p`. It grows fast at first, then slowly.
- **Embed file** ([`embed`](webflow-integration/wattiva-calculator-embed.html)): Slovak text, no build step, one button to the sign-up form.

## Repo structure

```
├── src/
│   ├── App.tsx                page and formula
│   ├── main.tsx               start
│   └── index.css              styles
├── webflow-integration/       files for a website, with a guide
├── wattiva-calculator-embed.html    same file as in webflow-integration
├── wattiva-calculator-widget.html   same file as in webflow-integration
├── index.html                 page shell
└── package.json               commands
```

## Where it fits in the Wattiva ecosystem

A visitor tries the calculator, then signs up on the Wattiva website. The calculator sends nothing to Wattiva systems.

```mermaid
flowchart LR
  V["Visitor"] -->|four numbers| C["FlexValue Calculator"]
  C -->|estimate| V
  C -->|button| W["Wattiva website, sign-up form"]
  style C fill:#5B21B6,color:#fff,stroke:#5B21B6
```

| Repo | Direction | Contract | Evidence |
|---|---|---|---|
| Wattiva website | links to it | the button in the embed and widget files opens the sign-up form | `webflow-integration/README.md` |
| Google Fonts (external) | loads | the embed page loads its fonts from Google | `wattiva-calculator-embed.html` |
| Google Analytics (external) | optional | click event if the website already uses it | `wattiva-calculator-embed.html` |

## Open TODOs

| Action | Size | Source |
|---|---|---|
| Keep one copy of the embed and widget files. Today there are two of each | S | `webflow-integration/README.md` |
| Add a test for the formula, so the copies cannot drift apart | S | `src/App.tsx` |
| Remove the unused database library and rename the package | S | `package.json` |
| Connect the button of the React page. It does nothing, unlike the button in the embed files | S | `src/App.tsx:220` |

## Roadmap

- **Now:** nothing in progress found (0 open issues, 0 open pull requests on 2026-12-22, last commit 2025-10-02).
- **Next:** no documented plan found.
- **Later:** no documented plan found.

**Proposed (not agreed):** none.

<sub>Verified against bfd2f21 on 2026-12-22.</sub>

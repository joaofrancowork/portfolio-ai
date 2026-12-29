# João Franco · Service Design & AI Engineering

Bilingual portfolio in Portuguese and English. Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. No build step or API key is needed.

## Featured work

`work.js` holds the five featured projects, what each one was made with and their case studies in both languages. Each case study has its own address, for example `/#acerto`. The products live in their own repositories: [acerto](https://github.com/joaofrancowork/acerto), [crivo](https://github.com/joaofrancowork/crivo), [ronda](https://github.com/joaofrancowork/ronda) and [intervalo](https://github.com/joaofrancowork/intervalo). BMW Volante, the car interior prototype, lives in `projects/volante/` and has no repository of its own. Add `?lang=en` to its address for the English version. Screenshots and the short recordings that play on the cards are in `assets/work/`; names ending in `-en` show the screens in English.

## Interactive projects

Each directory is a standalone static application. Its README covers the method, limitations and tests.

| Project | Source in this checkout | GitHub repository |
| --- | --- | --- |
| Traço · sketch recognition | [Python training and browser inference](projects/traco/) | [traco](https://github.com/joaofrancowork/traco) |
| Lado B · audio similarity | [Web Audio and nearest neighbours](projects/lado-b/) | [lado-b](https://github.com/joaofrancowork/lado-b) |
| Tinta · colour extraction | [OKLab and K-means](projects/tinta/) | [tinta](https://github.com/joaofrancowork/tinta) |
| Margem · extractive summaries | [TF-IDF and TextRank](projects/margem/) | [margem](https://github.com/joaofrancowork/margem) |

## Maintenance

Each tool is developed in its own repository, where its tests run. This site keeps a full copy in `projects/NAME/` and a ZIP of it, so it works offline. To update them after a change, export the repository's `main` branch over both with `git archive`. They do not update automatically.

The portfolio contains personal CVs, photographs, project artwork and approved-for-portfolio examples. Review these assets before making the site public. ELEVA application source code and customer records are outside this repository.

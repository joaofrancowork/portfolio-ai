# João Franco · Full-Stack & AI Engineering, UX/UI Design

Bilingual portfolio in Portuguese and English. Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. No build step or API key is needed.

## Featured work

`work.js` holds the four featured projects, what each one was made with and their case studies in both languages. Each case study has its own address, for example `/#acerto`. The products live in their own repositories: [acerto](https://github.com/joaofrancowork/acerto), [crivo](https://github.com/joaofrancowork/crivo), [ronda](https://github.com/joaofrancowork/ronda) and [intervalo](https://github.com/joaofrancowork/intervalo). Screenshots and the short recordings that play on the cards are in `assets/work/`.

## Interactive projects

Each directory is a standalone static application. Its README covers the method, limitations and tests.

| Project | Source in this checkout | GitHub repository |
| --- | --- | --- |
| Traço · sketch recognition | [Python training and browser inference](projects/traco/) | [traco](https://github.com/joaofrancowork/traco) |
| Lado B · audio similarity | [Web Audio and nearest neighbours](projects/lado-b/) | [lado-b](https://github.com/joaofrancowork/lado-b) |
| Tinta · colour extraction | [OKLab and K-means](projects/tinta/) | [tinta](https://github.com/joaofrancowork/tinta) |
| Margem · extractive summaries | [TF-IDF and TextRank](projects/margem/) | [margem](https://github.com/joaofrancowork/margem) |

## Maintenance

The portfolio includes full copies of the four tools so it works offline. The separate repositories are snapshots of their respective directories. After changes, regenerate the corresponding source ZIP inside `projects/` and sync that directory with its repository using `git subtree split --prefix=projects/NAME`. The repositories do not update automatically.

The portfolio contains personal CVs, photographs, project artwork and approved-for-portfolio examples. Review these assets before making the site public. ELEVA application source code and customer records are outside this repository.

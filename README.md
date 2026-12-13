# jayantteotia16.github.io

Personal academic site, built with Jekyll and served by GitHub Pages. Pushing to `master` publishes it.

## Updating content

| To change… | Edit |
|---|---|
| News on the home page | `_data/news.yml` (newest first; home shows 6, older ones fold away) |
| Publications | `_data/publications.yml` (add `selected: true` to show one on the home page) |
| "Ask" panel questions and answers | `_data/faq.yml` (`papers:` links an answer to a paper's "Ask about this paper" button) |
| Sketchbook (projects, travel, hobbies) | Copy `_sketchbook/_template.md` to a new file without the `_`, fill it in, remove `published: false` |
| About text, home layout | `index.html` |
| CV | `cv.md`, and replace `files/Resume.pdf` |
| Name, links, email | `_config.yml` → `author` |
| Colours and fonts | `assets/css/main.css` (variables at the top) |

Photos for Sketchbook entries go in `images/sketchbook/`.

## The Ask panel

No AI model runs on the site. A typed question is matched to the closest entry in `_data/faq.yml` by its words, so adding `keywords` to an entry helps people find it. Clicking a suggested question shows its answer directly.

## Preview locally

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

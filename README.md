# Hi, I'm Weiran
I’m Weiran Yao (姚巍然), Co-Founder and CTO at [ACTAVA](https://www.actava.ai/), and this is my Jekyll website.

Run locally with `npm run start` after installing the gems with `bundle install`.

## Updating the site

- Edit the introductions in `index.md` and `zh.md`. Both use the same portrait, contact links and layout.
- Update the news and selected papers in `_data/home.yaml`. Each paper ID is the filename in `_posts/papers` without its date or extension.
- Store verified counts and the snapshot date in `_data/impact.yaml`. Use GitHub stars and lifetime Hugging Face downloads. For xLAM, sum the official model repositories separately from the training datasets.
- Use `{% include mention.html id="edr" %}` at a project's first mention. For a paper introduced in the selected list, use its `impact` field in `_data/home.yaml`. The CV uses `highlights` in `_data/experiences.yaml` to add links and counts to the first mention in each role.
- A paper’s `redirect_to` is its main external link. Use the project page, an official article or the publication record. A separate `blog` field can link to additional coverage.
- Keep existing permalinks. Jekyll uses them to redirect old bookmarks. The article bodies stay in the repository, while the CV, archive, project list and Atom feed link directly to the external sources.

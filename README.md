# Subachan Subedi · Actuarial and risk analytics

[Live portfolio](https://subachansubedi.github.io/) · [Auto insurance study](https://subachansubedi.github.io/projects/auto/)

A static portfolio of independent analytical projects. Each case connects a business question to a reproducible source, chart, recommendation and limitation. No backend, analytics trackers, browser scripts or live data requests are required.

## Local preview

Use Node.js 22 or later and Python 3. From the repository root run

```sh
node build.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and refresh after rebuilding. Root-relative URLs require a web server. All build dependencies are built into Node.

## Editing

- Change the public name, location, social URLs, email, introduction, education and skills in `profile.json`. Each skill lists a category, a description and a project slug. Keep the current project slugs stable for external links.
- Set `resume` to a repository-relative path like `assets/resume.pdf` and commit the accessible, redacted PDF. The site adds view and download links. Leave the field empty to hide them.
- Add verified entries to the `experience` array, newest first. Each object has dates, role, organization and summary fields. Edit the about array to change the bullet labels and descriptions.
- Add a string for each exam to `exams`. Include the exam name, an explicit status (passed, scheduled or planned) and the relevant month and year. Use “passed” only after official confirmation. Empty lists stay hidden.
- Edit `projects.json` to change an existing study. The short homepage text is `takeaway`. The study opens with `summary`. Keep recommendations separate from observed outcomes. Write plain text without HTML, use typographic quotes and avoid angle brackets. Only publish trusted, reviewed content.
- To add a project, duplicate a complete object and use a unique lowercase slug with letters, numbers or hyphens. Set `repo` to a repository under the profile account and `source` to an exact evidence path on main. Optional `report` and `model` point to the PDF and Excel file. Use a chart of comparable nonnegative values with matching labels, a unit and a scope note. The dollar format assumes millions. Put the flagship project first. The third and fourth studies share a row on large screens.
- For a dashboard, add a WebP file at `assets/SLUG.webp`, set `preview` to the original screenshot path in the project repository, and set `size` to the local image width and height in pixels. Remove both fields for chart-only studies. Verify captions and figures after every update.
- Change color variables and fonts in `style.css`. The laptop table in table.mjs uses the auto project’s deductible_analysis.csv. Update its values and the corresponding alt text together. Replace the hero illustration in assets/analysis.webp and update its dimensions and alternative text in build.mjs. Use a 1200 × 630 JPEG for assets/share.jpg. Font licenses are included in assets.

## Publish

GitHub Pages publishes the root of main through its built-in Pages workflow. The generated HTML, SVG, robots file and sitemap are versioned so no custom action, package installation or deployment secret is needed. Rebuild before committing. For a removed study, also remove its obsolete generated directory after checking inbound links.

```sh
node build.mjs
git status --short
git add -A
git diff --cached --stat
git commit -m "Update portfolio case studies"
git push origin main
```

Check that only intended public files are staged. Monitor **Actions → pages build and deployment**. After it completes, verify the homepage, case study deep links, social preview, contact links and an unknown URL. Check a narrow screen and keyboard navigation. To roll back, revert the relevant commit and push the revert.

Update highSchool and deansList in profile.json. Each courses group takes entries formatted as CODE|Title or CODE|Title|Term for work listed in progress. Remove the term only after completion is verified.

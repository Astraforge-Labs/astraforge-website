# Content

Add a Markdown file to src/content/research, projects or publications. Its filename determines the stable URL. Use a unique, durable lowercase slug.
Frontmatter: title, summary, category, status, date (YYYY-MM-DD), optional author, repository (absolute URL), and featured (boolean). Article body is Markdown. The content collection validates metadata at build time.

Use status Proposed for plans, and distinguish verified results from intent. Add references and methodology as applicable. Mark drafts clearly or keep them out of the content directory until approved. Never put secrets or private datasets in Markdown. Homepage research is selected by featured; project and publication listings update automatically.

For a new article, run lint, check, build and test; then commit and push. Preview and merge following review. Update the relevant Markdown project page when repository documentation changes.

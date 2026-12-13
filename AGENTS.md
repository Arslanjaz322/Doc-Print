<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The print tool is a vanilla-JS app: markup in `src/components/print-tool/markup.ts`, logic in `public/print-tool/tool.js` (loaded once by `src/routes/index.tsx`), styles in `src/components/print-tool/print-tool.css`. Why: it is the user's existing tool; porting 36 KB of canvas logic to React would risk regressions. Keep every id/data-*/class the script queries.
- Scan enhance is fully client-side (in `tool.js`); there is no server AI call and no API key is needed.
- Print CSS hides everything except `#pv` inside `#app`; keep `#app` a direct child of `<body>`. Why: printing relies on it.

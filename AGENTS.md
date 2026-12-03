<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Landing content, contacts and figures live in `src/config/site.ts`; edit there, not in components — single source for client edits.
- Lead forms post via `submitLead` server fn to the `LEAD_WEBHOOK_URL` secret; without it the UI shows an honest "not configured" fallback — never fake a confirmation.

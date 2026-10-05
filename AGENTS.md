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

- Use TanStack Router file routes for every public page and a shared SiteLayout in the root route; this keeps navigation and page metadata consistent on the fixed stack.
- Keep product trial forms presentational and their download buttons disabled until real installer files are supplied; this avoids implying a download exists.
- Keep the two product FAQs in a shared presentation component with separate product copy; this prevents their distinct seat policies from being conflated.

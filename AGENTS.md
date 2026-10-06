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
- Trial forms are lead capture only: a server function emails each submission via Resend (RESEND_API_KEY secret) to the address in the TRIAL_NOTIFY_EMAIL secret — no hardcoded recipient, honest failure when either secret is unset, no database storage, and no installer download is offered until real files exist; this keeps the flow honest.
- Keep the two product FAQs in a shared presentation component with separate product copy; this prevents their distinct seat policies from being conflated.
- Use “North19 RecruitLite AI” for the product's full branded name; “RecruitLite” may remain in general prose where the parent brand is not repeated.

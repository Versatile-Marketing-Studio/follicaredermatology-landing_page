# Follicare appointment landing page

Frontend preview built with Next.js, React, and TypeScript. Forms validate locally but **do not send or store enquiries**.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Check with `npm run lint`, `npm run typecheck`, and `npm run build`.

## Hallmark design tooling

The [Hallmark repository](https://github.com/nutlope/hallmark) is cloned locally at `.tools/hallmark` and ignored by Git. The reviewed commit is `04977e15f3dfd6ee4b74c887dac3eb52665d6c92`. Restore it on another machine with:

```powershell
git clone https://github.com/nutlope/hallmark.git .tools/hallmark
git -C .tools/hallmark checkout 04977e15f3dfd6ee4b74c887dac3eb52665d6c92
```

The design reference is in `design.md` and `.hallmark/brand-spec.md`. Hallmark's lint script is at `.tools/hallmark/skills/hallmark/scripts/sloplint.mjs`.

## Integration boundary

`lib/appointment.ts` defines the single frontend validation contract. `components/AppointmentForm.tsx` renders both the dialog and embedded placement. Add the later server endpoint, confirmed success response, deduplication, Google Sheets delivery, and Meta Lead event together; do not replace the preview message with a thank-you until the server confirms the enquiry. Clinic content and image approvals remain open in `plan.md`.

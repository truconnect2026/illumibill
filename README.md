# IllumiBill

Production-ready MVP for decoding medical, legal, and complex invoices. Upload a PDF or image, extract line items, and get a premium report with flags and explanations.

## Stack
- Next.js 14 (App Router) + TypeScript
- TailwindCSS + shadcn/ui-style components
- Stripe Checkout + webhooks
- pdfjs-dist (PDF extraction), tesseract.js (OCR)
- In-memory analysis store + localStorage history

## Getting started
```bash
npm install
npm run dev
```

## How to generate report PDF
1. Run an analysis and open the results page.
2. Click **Download report** to open the print-optimized report in a new tab.
3. The report auto-opens the print dialog. Choose "Save as PDF".

## Environment variables
Create a `.env.local` file:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_CREDITS_PACK=price_...
STRIPE_PRICE_PRO_SUB=price_...
```

## Stripe webhook forwarding
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Usage & gating
- **Free tier**: 1 analysis per browser (localStorage).
- **Credits pack**: Stripe Checkout adds 5 credits via webhook; credits stored in `/data/entitlements.json` keyed by customer id.
- **Subscription**: Stripe subscription toggles `subscriptionActive` via webhook.
- **Gating**: analysis allowed when free remaining > 0 OR credits > 0 OR subscription active.

## Notes
- Analyses are stored in-memory on the server and mirrored to localStorage for refresh persistence.
- Entitlements are stored server-side in `/data/entitlements.json` and updated only via Stripe webhooks.

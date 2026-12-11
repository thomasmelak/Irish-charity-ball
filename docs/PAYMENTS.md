# Online ticket payments

Dashen Bank sponsors the ball, and its partner **StarPay** will take payments (card, mobile money and bank, local and international) and reconcile them in StarPay's portal. StarPay has promised its API and a sandbox. Until those arrive, the site runs a **test payment** flow so the whole booking can be tried without taking money.

## How it fits together

The site is static (GitHub Pages), so it can't hold a secret key. Payments go through a small provider layer in `src/lib/payments/`:

| File | What it does |
|---|---|
| `types.ts` | The `PaymentProvider` interface every provider implements |
| `sandbox.ts` | Test payment page at `/tickets/test-payment`. No money taken |
| `starpay.ts` | StarPay, placeholder until the API docs arrive |
| `orders.ts` | Builds the order and its reference (e.g. `ICB27-7K3QD`) |
| `index.ts` | Picks the provider from `VITE_PAYMENT_PROVIDER` |

Prices come from `src/lib/content/event.ts`. The booking flow is:

1. The guest picks tickets, currency (US$ or birr) and enters name, email and phone on `/tickets`.
2. The site creates an order with a reference and asks the active provider to start checkout.
3. The guest pays on the provider's hosted page.
4. The provider sends the guest back to `/tickets/confirmation?ref=...&status=...`.
5. The committee sees and reconciles every payment in StarPay's portal, by order reference.

## Connecting StarPay

Two options, depending on what StarPay offers:

**A. Payment links (simplest, no server).** If StarPay can issue a payment link per ticket type and currency, `starpay.ts` can return the matching link and nothing else is needed.

**B. API with a secret key (most likely).** A tiny checkout function (Cloudflare Worker, Netlify/Vercel function, or similar) holds the StarPay key. The site posts to it and it answers with StarPay's checkout URL.

Contract for that function:

```http
POST {VITE_STARPAY_CHECKOUT_URL}
Content-Type: application/json

{
  "reference": "ICB27-7K3QD",
  "ticketType": "table",
  "quantity": 1,
  "currency": "ETB",
  "buyer": { "name": "...", "email": "...", "phone": "...", "organisation": "..." },
  "seating": "Table 12, seat 4",
  "returnUrl": "https://.../tickets/confirmation?ref=ICB27-7K3QD",
  "cancelUrl": "https://.../tickets/confirmation?ref=ICB27-7K3QD&status=cancelled"
}

200 OK
{ "checkoutUrl": "https://<starpay hosted checkout>" }
```

The function must **re-price the order itself** from ticket type, quantity and currency (never trust an amount from the browser), then create the StarPay payment with the reference, and should receive StarPay's payment callback to confirm payment and email the guest their tickets.

Then set the repository variables `PAYMENT_PROVIDER=starpay` and `STARPAY_CHECKOUT_URL=...` and re-run the deploy.

## Questions for StarPay

- Hosted checkout or payment links? Which fits a static site best?
- Auth scheme, endpoints, and the fields to create a payment (amount format, currency codes for ETB and USD)
- Return URL parameters (how the guest's status comes back)
- Callback/webhook format and signature
- Sandbox base URL and test cards / test mobile money numbers
- Settlement: do US$ payments settle in US$ or convert to birr?
- Can the guest get an automatic receipt email from StarPay?

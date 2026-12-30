# Ask Poly's AI

A small Cloudflare Worker that lets [Ask Poly](https://ankitgupta1729.github.io/assistant/) chat with a free open-weight AI model. It holds no key.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ankitgupta1729/ankitgupta1729.github.io/tree/main/server/ask-poly)

1. Sign up at Cloudflare for free. Don't add a card, and stay on the Workers Free plan.
2. Press the button above and sign in.
3. Connect GitHub when asked, keep the names as they are, and press Deploy.
4. Copy the address it shows, which ends in `workers.dev`, and put it in `AI.host.url` in `src/consts.ts`.

On the free plan it stops at the daily allowance instead of charging, and starts again at 5:30 AM India time.

# Designmela Studio — Owner Review & Pre-Launch Readiness Checklist

This internal checklist tracks items that require studio owner input, legal sign-off, or external hosting/provider configuration before final public marketing promotion.

## 1. Legal Entity Particulars (Required Owner Confirmation)
Do not publish until reviewed with legal counsel:
- [ ] Confirmed Legal Operating Entity Name (e.g., sole proprietorship / LLP / private limited company operating Designmela Studio & Designmela).
- [ ] Confirmed Registered Office Address / City / State / PIN (India).
- [ ] GSTIN / PAN / CIN (if applicable for commercial invoicing & tax display).
- [ ] Designated Grievance / Privacy Contact Officer name alongside `hello@designmela.com`.
- [ ] Confirmed Governing Law & Exclusive Jurisdiction City/State clause in `/terms` & client SOW templates.

## 2. Written Project & Legal Agreement Clauses (Recommended Legal Review)
- [ ] Review `/privacy-policy` and `/terms` (website use + project SOW framework) with an intellectual-property & privacy attorney covering India DPDP Act, UK/EU GDPR, and US client engagements.
- [ ] Confirm advance payment percentages, milestone invoicing, cancellation terms, and tax rules in written client SOW templates.
- [ ] Confirm written portfolio display permission addendum / clause for signed proposals.
- [ ] Retain documented likeness & voice release forms whenever any real talent likeness is commissioned.

## 3. Infrastructure, Email, Storage & AI Provider Configuration
- [ ] **Enquiry Email / Webhook (`CONTACT_WEBHOOK_URL`):** Currently not set in local `.env`; set `CONTACT_WEBHOOK_URL` (e.g. Resend / CRM / serverless webhook) in Vercel Production Environment Variables so `/api/enquiry` dispatches real notifications.
- [ ] **Private Reference File Forwarding / Storage:** `/api/enquiry` validates optional reference uploads (<= 5 MB, JPG/PNG/WebP/PDF magic-byte check) without writing files publicly; connect private S3/R2/signed storage or encrypted webhook attachment pipeline if uploaded files must persist beyond notification metadata.
- [ ] **Unused Local `.env.local` Cloudinary Keys:** Site media is self-hosted under `public/assets/studio/`. Rotate/revoke the local `CLOUDINARY_*` keys in `.env.local` if no longer required, and verify Vercel project settings contain zero unused third-party secrets.
- [ ] **Distributed Rate Limiting:** `/api/enquiry` enforces in-memory sliding rate limiting per serverless instance (`6 req / 10 min`). Add Upstash Redis / Vercel Edge Firewall / Cloudflare Turnstile if high-volume DDoS protection is needed.
- [ ] **AI Production Provider Terms Audit:** Verify commercial & training opt-out toggle status on every generative image/video provider used internally (e.g., Sogni / Runway / Midjourney / Kling / Flux / OpenAI / Gemini accounts) and record DPAs before ingesting embargoed unreleased client SKUs.
- [ ] **Exact Data Retention Windows:** Set specific calendar retention targets in months/years for unconverted enquiries, completed project archives, and access logs once confirmed with your accountant & counsel.

## 4. Dependency Advisory Note
- [ ] `npm audit --omit=dev` flagged known advisories in `@tanstack/react-start` (`1.168.32`), `seroval` (`<=1.6.10`), and `source-map-js` (`1.0.0–1.2.1`). Removed the insecure `DANGEROUSLY_DEPLOY_VULNERABLE_TANSTACK_START_XSS: "1"` override from `vercel.json`; evaluate upgrading `@tanstack/react-start` paired with `@lovable.dev/vite-tanstack-config` compatibility testing on a staging branch.

## 5. External Search & Hosting Verification (After Domain Connection)
- [ ] Verify HTTPS, HSTS, and live response headers on `https://studio.designmela.com`.
- [ ] Register & verify `https://studio.designmela.com` in Google Search Console and submit `https://studio.designmela.com/sitemap.xml`.
- [ ] Register & verify `https://studio.designmela.com` in Bing Webmaster Tools and submit the sitemap URL.
- [ ] Optionally wire privacy-respecting analytics inside `consentManager.subscribe` gated strictly on `consentManager.canLoad("analytics") === true`.

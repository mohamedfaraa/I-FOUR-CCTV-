# I FOUR CCTV — Website Starter

This is a responsive **starter project / visual prototype** for the I FOUR CCTV platform.

## Run locally

1. Install Node.js 18 or newer.
2. Extract this ZIP.
3. Open a terminal in the project folder.
4. Run `npm install`
5. Run `npm start`
6. Open `http://localhost:3000`

## Included

- Responsive dark-themed marketing website
- Feature, subscription, shop and role sections
- Demo customer portal dialog
- Basic Express server and health endpoint
- Subscription plan information endpoint

## Important: not production-ready yet

This starter does **not** currently provide real CCTV video streaming, user registration/login, passkeys, OTP, camera pairing, camera sharing enforcement, payments, orders, or a production database. The camera tiles are clearly marked as preview placeholders.

Before accepting customers or connecting real cameras, the project needs:
- Tenant-isolated database and server-side authorization for every camera operation
- Secure authentication, passkeys/WebAuthn, OTP, session revocation, rate limiting and CSRF protection
- A secure video gateway using supported protocols / vendor integrations; never expose camera passwords or raw RTSP streams to browsers
- Camera ownership verification and explicit customer consent before sharing
- Payment provider merchant accounts and server-verified payment webhooks
- HTTPS, backups, monitoring, security testing and deployment configuration

Camera compatibility varies by exact model and firmware. Hikvision, Dahua, EZVIZ and ONVIF/RTSP support must be tested model by model. EZVIZ cloud integrations may require approved vendor APIs.

## Payment notes

Visa/Mastercard are processed through a contracted payment gateway, not by storing card details in this application. PayHere / Stripe availability, currencies and merchant eligibility must be confirmed with each provider before integration.

## Branding

Replace the sample contact address and add the real business contact details, legal pages, privacy policy and terms before launch.

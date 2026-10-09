# Ntakazezulu Trading website

Website for Ntakazezulu Trading, built with Next.js. It includes home, about, services and contact pages, plus direct phone and WhatsApp links.

## Run locally

Install dependencies, then run:

    npm install
    npm run dev

Open http://localhost:3000.

## Configure contact email

Copy .env.example to .env.local and set EMAIL_USER to the Gmail inbox that should receive enquiries and EMAIL_PASS to that account's Google app password. App passwords require 2-Step Verification. Keep .env.local private and configure the same variables in your hosting provider before deploying.

## Build for production

    npm run build
    npm start

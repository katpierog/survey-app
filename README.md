# Survey App

Personal starter template: Next.js, TypeScript (strict), Tailwind CSS,
ESLint, Prettier and CI on GitHub Actions.

![CI](https://github.com/katpierog/nextjs-starter/actions/workflows/ci.yml/badge.svg)

## Demo

Live demo: https://survey-app-theta-eight.vercel.app/

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, ESLint, Prettier

## Getting started

Requires Node 24 (see `.nvmrc`) and pnpm.

    pnpm install
    cp .env.example .env.local
    pnpm dev

## Scripts

- `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm build`

## Architecture decisions

See `docs/adr/`.

## Known limitations

- The demo database runs on Neon's free plan and scales to zero after 5
  minutes of inactivity, so the first request after a break can be slower.

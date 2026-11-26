# Technical Decisions

## Frontend: Next.js

Selected for dynamic website rendering, reusable React
components and SEO capabilities.

## Backend: Laravel

Responsible for business logic, REST APIs, validation,
database operations and future AI integration.

## Database: MySQL 8.4 with Docker

Provides an isolated and reproducible database environment
without interfering with existing local databases.

## Architecture: Monorepo

Frontend and backend remain separate applications within
a single Git repository.

## AI Generation Strategy

Planned approach: structured JSON and reusable website
components instead of unrestricted AI-generated HTML.

## Security

Environment variables and credentials must never be
committed to version control.


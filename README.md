# Квиз

![App Preview](https://imgix.cosmicjs.com/318c9950-03f7-11f2-b5b2-779f7fe0c51f-autopilot-photo-1451187580459-43490279c0fa-1798597062491.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A responsive trivia game with a Russian interface, powered by [Cosmic](https://www.cosmicjs.com).

## Features

- Categories with cover, description and question count
- Play one category or all questions
- Instant feedback with explanations, difficulty and points
- Progress indicator, results screen and replay
- Content loaded from Cosmic on every request

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b3469a9d415d7a7bfa00333&clone_repository=6b346a50d415d7a7bfa003a6)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: сделай мне игру"

### Code Generation Prompt

> "Build a Next.js application for a website called "jeramys-project-production-app-9ev5". The content is managed in Cosmic CMS with the following object types: categories, questions. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A quiz (trivia) website with the entire UI in Russian, built on the existing content types "categories" (name, description, cover) and "questions" (question, image, option_a-d, correct_answer A-D, category, difficulty, points, explanation). Home page lists categories with cover, description and question count, plus an option to play all questions. Quiz page shows one question at a time with four answer buttons, instant right/wrong feedback, the explanation, difficulty, points and a progress indicator. Results screen shows total score, number of correct answers and a replay button. Handle optional images gracefully, work well on mobile, and load content from Cosmic so new categories and questions appear without code changes."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16, React 19, TypeScript
- Tailwind CSS
- [Cosmic](https://www.cosmicjs.com/docs) JavaScript SDK

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with `categories` and `questions` object types

### Installation
```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment. The `lib/cosmic-preview.ts` file is added by the Cosmic deployment. If you run the project elsewhere, you need to supply it, exporting `getCosmic()`.

## Cosmic SDK Examples

```typescript
const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'questions', 'metadata.category': categoryId })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

| Type | Metafields |
|---|---|
| `categories` | name, description, cover |
| `questions` | question, image, option_a–d, correct_answer, category, difficulty, points, explanation |

## Deployment Options

- **Vercel:** import the repository and add the three environment variables.
- **Netlify:** use `bun run build` with the Next.js runtime and add the same variables.

<!-- README_END -->
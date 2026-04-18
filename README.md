# My Creative Work Portfolio

![App Preview](https://imgix.cosmicjs.com/ce50ba50-3afd-11f1-8948-413c2f327982-autopilot-photo-1596526131083-e8c633c948d2-1776499718760.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A stunning, modern creative portfolio website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎨 Beautiful project gallery with detailed pages
- 👤 Comprehensive about page with skills and bio
- 📬 Contact page with social links
- ⚡ Server-side rendering with Next.js 16
- 📱 Fully responsive design
- 🖼️ Optimized images via imgix
- 🎯 SEO-friendly URLs
- 💨 Fast page loads

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e33bc4e8787a5bd2e1b70f&clone_repository=69e33c9ae8787a5bd2e1b730)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a creative portfolio website with projects, an about page, and contact information.
>
> User instructions: I wanna create a manga I'll tell the story can you draw ??"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Creative Work". The content is managed in Cosmic CMS with the following object types: projects, about, contact. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: I wanna create a manga I'll tell the story can you draw ??

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety throughout
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Content management
- **imgix** - Image optimization

## Getting Started

### Prerequisites

- Bun or Node.js 18+
- A Cosmic account with content set up

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

### Fetching All Projects
```typescript
const response = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching About Page
```typescript
const response = await cosmic.objects
  .findOne({ type: 'about' })
  .depth(1)
```

## Cosmic CMS Integration

This application integrates with three Cosmic object types:

- **Projects**: Portfolio work with images, descriptions, and categories
- **About**: Personal/professional information including bio and skills
- **Contact**: Contact details and social media links

## Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Configure build settings: `bun run build`
4. Add environment variables

<!-- README_END -->
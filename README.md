
# Easy Car Scrap

> A production-ready web application for submitting old car details and receiving a quote with validation, file upload, email notification, and CAPTCHA protection.

## Overview

Easy Car Scrap is a polished frontend application built with React, TypeScript, and Tailwind CSS. It enables users to submit vehicle details, attach supporting documents, and receive a quote request via email. The application includes spam protection, form validation, and smooth animations for a modern user experience.

## Key Features

- Responsive UI for mobile and desktop
- Advanced form validation with user-friendly feedback
- File upload support for images and PDFs
- Email notifications on successful submission
- Google reCAPTCHA protection against spam
- Framer Motion animations for a refined interface
- Clean and scalable component architecture

## Tech Stack

- React (Vite)
- TypeScript
- Tailwind CSS
- EmailJS for email handling
- Google reCAPTCHA for spam protection
- Framer Motion for animations

## Setup Instructions

1. Clone the repository
2. Run:

```bash
npm install
```

3. Create a `.env` file in the project root with the following keys:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_RECAPTCHA_SITE_KEY=
```

4. Start the development server:

```bash
npm run dev
```

## Deployment

This project is deployed using Vercel.

## Project Structure

- `src/` — Application source code
- `src/app/` — Top-level app container and layout
- `src/app/components/` — Reusable UI sections and page components
- `src/app/components/ui/` — Shared design system components and primitives
- `src/styles/` — Global styling, theme configuration, and CSS utilities



## Future Enhancements

- Backend integration with Node.js and a database
- Cloud file storage for uploaded documents
- Administrative dashboard for quote management
- Authentication and user accounts

## Author

Shriram Gupta

## License

All rights reserved. This project is proprietary and not licensed for public use, distribution, or modification.
  
# fron-movie-quotes-sandro-adamashvili

## Table of Contents

- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Development](#development)
- [Resources](#resources)

---

## Introduction

**Movie Quotes** is a movies and quotes platform that:

- Browses movies and quotes
- Lets users like & comment on quotes
- Adds movies with posters & genres
- Authenticates via email/password and Google OAuth
- Receives real-time updates via Pusher

The Front-End is built with **Next.js + Typescript** and communicates with the Laravel backend over a secure API, follows a strict folder structure, and uses TailwindCSS for styling.

---

## Prerequisites

Before working with this project, ensure the following tools are installed:

- Node.js v18 or higher
- npm
- Git

---

## Tech Stack

- **Framework:** Next.js v15.3.5 (pages/ directory)
- **Language** Typescript
- **API Requests:** TanStack React Query
- **Validation/forms:** React Hook Form
- **Styling:** TailwindCSS
- **Linter & Formatter:** ESLint & Prettier
- **Deployment:** GitHub Actions CD pipeline

---

## Getting Started

### Local Setup

Clone the repository:

```bash
git clone https://github.com/my-app.git
cd my-app
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run build
npm start
```

The application will be available at http://localhost:3000.

### Configure Environment

Update your .env file for local development:

```ini
NEXT_PUBLIC_API_BASE_URL=https://back-app-url.ge
NEXT_PUBLIC_FRONTEND_ORIGIN=https://front-app-url.ge
NEXT_PUBLIC_EMAIL_SENDER="your@email.com"

NEXT_PUBLIC_PUSHER_APP_ID=your-app-id
NEXT_PUBLIC_PUSHER_APP_KEY=your-app-key
NEXT_PUBLIC_PUSHER_APP_SECRET=your-app-secret

NEXT_PUBLIC_IMAGE_DOMAINS=lh3.googleusercontent.com,localhost,dummyimage.com,your-app.ge
```

---

## Deployment

### Server Preparation

First, SSH into the server:

```
ssh username@ipAddress
```

Update package information:

```
sudo apt update
```

Install Node.js:

```
curl https://deb.nodesource.com/setup_16.x | sudo bash
sudo apt install nodejs
```

### Deploying the Application

Navigate to the home directory and create an apps folder:

```bash
cd ~
mkdir apps
cd apps
```

Clone the repository:

```
git clone https://github.com/my-app.git
cd my-app
```

Install dependencies:

```
npm install
```

Generate the production build:

```
npm run build
```

pm2 configuration

```
pm2 start --name=nextjs-example npm -- start
```

---

## Development

### CI/CD Pipeline

This project uses GitHub Actions for continuous deployment.
On every push to the main branch, the pipeline automatically:

1. Connects to the server via SSH
2. Navigates to the project directory
3. Pulls the latest code (git pull)
4. Installs Node.js dependencies (npm ci)
5. Builds the production-ready Next.js app (npm run build)
6. Restarts the application with PM2 (pm2 restart app-name)

You can find the pipeline definition in .github/workflows/(cd.yml or ci.yml).

---

## Resources

- [Frontend Repository](https://github.com/RedberryInternship/front-movie-quotes-sandro-adamashvili)

- [Backend Repository](https://github.com/RedberryInternship/back-movie-quotes-sandro-adamashvili)

- [Assignement Docs](https://redberry.gitbook.io/assignment-v-movie-quotes-upgraded)

- [Figma Design](https://www.figma.com/design/5uMXCg3itJwpzh9cVIK3hA/Movie-Quotes-Bootcamp-assignment?node-id=0-1&p=f&t=7kGxVXIMycs9OhsH-0)

- [Deployed Website (front)](https://movie-quotes.sandro-adamashvili.redberryinternship.ge/)

- [Deployed Website (back)](https://api.movie-quotes.sandro-adamashvili.redberryinternship.ge/)

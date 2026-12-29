<h1 align="center">
  <a href="#">Project Arcadia (Frontend)</a>
</h1>

<p align="center">
 <a href="#about">About</a> •
 <a href="#features">Features</a> •
 <a href="#tech-stack">Tech Stack</a> •  
 <a href="#architecture">Architecture</a> • 
 <a href="#ai-usage-disclosure">AI Usage Disclosure</a> • 
</p>

# About
Arcadia, the ultimate Otaku platform.  
Track, explore, rate of your favorite anime, games, manga and more.   
No need for managing multiple accounts, do it all on the Arcadia Platform.

## 🌐 Live Demo
Check it out here: https://arcadia-platform.vercel.app

## 📸 Screenshots

Screenshots will be added later

![Homepage](./public/screenshots/homepage.png)

## ✨ Features

- Responsive design from slim mobile, mini tablets, to widescreens and everything in between
- API integration into the Arcadia API
- Ease of language switching between Japanese and English

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js |
| Language | TypeScript |
| UI Library | Chakra UI |
| Styling | SCSS |
| State Management | Zustand |
| Data Fetching | Default Fetch |
| Package Manager | npm |
| Deployment | Vercel |

## 📋 Prerequisites

Before running the project, ensure you have:

- Node.js (version specified in package.json or .nvmrc)
- npm
- Git

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-org/your-project.git
```

Navigate to the project directory:

```bash
cd your-project
```

### 2. Install dependencies

```bash
npm install
```

For reproducible installs using an existing lockfile:

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory.

Refer to `.env.example` for required variables.

Example:

```env
NEXT_PUBLIC_ARCADIA_API_URL = 'http://127.0.0.1:8000/api/'
NEXT_PUBLIC_ARCADIA_GRAPH_URL = 'http://127.0.0.1:8000/graphql/'
```

Environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| NEXT_PUBLIC_ARCADIA_API_URL | Backend API to REST endpoint | Yes |
| NEXT_PUBLIC_ARCADIA_GRAPH_URL | Backend API to GraphQL endpoint | Yes |

Important:
Never commit secrets or credentials to version control.
Variables prefixed with NEXT_PUBLIC_ are exposed to the browser.

### 4. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm run start | Start production server |
| npm run lint | Run ESLint |
| npm run test | Run tests, if configured |

Scripts must match those defined in package.json.

## 🏗 Architecture

Arcadia follows a feature based architecture

### Actions

Reused and general server actions for the platform

### Components

Reused custom components as well as modified components from the Chakra UI library

### Features

Arcadia app based features (ie: Miru, Yomu, Asobu, etc) as well as general features voice actors, characters and authentication

### State Management

Depending on complexity, states are handled through the normal provider/context or the zustand library

## 🔌 API Integration

Arcadia operates on a BFF (backend for frontend) methodology to communicate with the Arcadia API.  
Centralizing cookies as well as utilizing proxy was the main reasons behind this decision.

## 🧪 Testing

Testing will be added later, but plans include utilizing cypress for end to end testing.  
A linter will also be implemented to maintain code quality.  

Run tests using:

```bash
npm run test
```

Only include this command if the script is configured.

## 🌿 Git Workflow

Suggested branch naming conventions:

- feature/feature-name
- fix/bug-description
- chore/task-description
- docs/documentation-update

Example:

```bash
git checkout -b feature/user-profile
```

## 📚 Additional Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Chakra UI](https://chakra-ui.com/docs/get-started/installation)
- [SASS](https://sass-lang.com/documentation/)

## ai-usage-disclosure

For building out Arcadia, AI usage is kept to a **minimum**, mainly used to help debugging and refactoring the code base.  
All the code written as well as the solution methodologies are written by me and if needed, optimized by AI.  
Though there is a push to be fully dependent on AI for code generation, I do indeed actually enjoy coding and problem solving with my own brain.

## 👥 Maintainers

Maintained by D2X.

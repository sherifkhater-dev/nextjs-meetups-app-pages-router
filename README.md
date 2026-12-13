# Next.js Meetups App (Pages Router)

A full-stack meetup application built with **Next.js Pages Router**, **React**, and **MongoDB**.

The application allows users to browse available meetups, view detailed information about individual meetups, and create new meetups.

## 🌐 Live Demo
[Click Here](https://nextjs-meetups-app-pages-router.vercel.app/)

## 📸 Preview

![nextjs-meetups-app-pages-router](./public/site.png)



## Features

- Browse all available meetups.
- View detailed meetup information.
- Add new meetups through a form.
- Store and retrieve meetup data from MongoDB.
- API Routes for handling meetup submissions.
- Dynamic routes for individual meetup pages.
- Static Site Generation (SSG) using `getStaticProps` and `getStaticPaths`.
- Incremental Static Regeneration (ISR) for updating static pages.

## Technologies Used

- Next.js (Pages Router)
- React
- JavaScript
- MongoDB
- MongoDB Node.js Driver
- CSS Modules

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/nextjs-meetups-app-pages-router.git
```

2. Navigate to the project directory:

```bash
cd nextjs-meetups-app-pages-router
```

3. Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory and add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## Project Structure

```text
├── components/
│   ├── layout/
│   ├── meetups/
│   └── ui/
├── pages/
│   ├── api/
│   │   └── new-meetup.js
│   ├── [meetupId].js
│   ├── index.js
│   ├── new-meetup.js
│   └── _app.js
├── styles/
├── .env.local
├── .gitignore
├── next.config.js
├── package.json
└── README.md
```

## About This Project

This project was built as part of the Next.js section of the course:

**React - The Complete Guide (incl. Next.js, Redux)** by Maximilian Schwarzmüller.

It was developed for learning and practicing Next.js Pages Router, MongoDB integration, API Routes, Static Site Generation (SSG), and Incremental Static Regeneration (ISR).


## License

This project is available under the MIT License.

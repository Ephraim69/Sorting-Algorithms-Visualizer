# Sort Visualizer

An interactive web application designed to help users understand sorting algorithms through step-by-step visual animations.

#### Demo:
https://github.com/user-attachments/assets/8af4bb13-b257-4948-a2ed-ae96ddee2540


## Features

- **Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, and Merge Sort.
- **Interactive Controls**: Play/pause, step-by-step navigation, and adjustable execution speed.
- **Complexity Analysis**: Educational information about time and space complexity for each algorithm.
- **Dark Mode UI**: A modern, responsive interface optimized for clarity.

## Tech Stack

- **Frontend**: React, Framer Motion, Tailwind CSS, Shadcn UI.
- **Backend**: Express, Node.js.
- **Database**: PostgreSQL with Drizzle ORM.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or bun

### Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Setup**:
   Ensure you have a PostgreSQL database available and set the `DATABASE_URL` environment variable.
   ```bash
   # Run migrations
   npx drizzle-kit push
   ```

3. **Start the Application**:
   ```bash
   npm run dev
   ```

4. **Access the App**:
   Open your browser and navigate to `http://localhost:5000`.

## Project Structure

- `client/`: Frontend React application.
- `server/`: Express backend and database logic.
- `shared/`: Shared types and database schema.
- `attached_assets/`: Static assets used in the project.

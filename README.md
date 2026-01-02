# Notesnook Clone - Privacy-Focused Note-Taking Application

A full-stack, privacy-focused note-taking application inspired by Notesnook. Built with the MERN stack (PostgreSQL variant) and featuring end-to-end encryption, rich text editing, and comprehensive organizational features.

## Features

### Current (MVP - Phase 1)
- User authentication (JWT-based)
- Create, read, update, delete notes
- Rich text editing with TipTap
- Two-pane layout (notes list + editor)
- Search functionality

### Coming Soon
- **Phase 2**: Three-pane layout, Notebooks, Tags, Favorites, Trash, Archive
- **Phase 3**: End-to-end encryption, Attachments, Versioning, Publishing, Real-time sync

## Technology Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- TipTap for rich text editing
- Zustand for state management
- React Query for server state management
- Tailwind CSS for styling
- React Router for navigation

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL with TypeORM
- JWT for authentication
- bcrypt for password hashing

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14

## Project Structure

```
.
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── services/    # API services
│   │   ├── store/       # Zustand stores
│   │   ├── types/       # TypeScript types
│   │   ├── utils/       # Utility functions
│   │   └── styles/      # Global styles
│   └── package.json
├── server/              # Express backend application
│   ├── src/
│   │   ├── models/      # TypeORM entities
│   │   ├── routes/      # Express routes
│   │   ├── controllers/ # Route controllers
│   │   ├── middleware/  # Express middleware
│   │   ├── config/      # Configuration files
│   │   ├── utils/       # Utility functions
│   │   └── migrations/  # Database migrations
│   └── package.json
└── package.json         # Root package (workspace manager)
```

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd notesnook-clone
```

### 2. Set Up Environment Variables

Copy the example environment file and update with your configuration:

```bash
cp .env.example .env
```

Edit `.env` and configure:
- Database credentials
- JWT secrets (use strong, random strings)
- Server port
- Other configuration as needed

### 3. Set Up PostgreSQL Database

Create a PostgreSQL database for the application:

```bash
psql -U postgres
CREATE DATABASE notesnook_dev;
\q
```

Update the `DATABASE_URL` and other database variables in your `.env` file.

### 4. Install Dependencies

From the root directory, install all dependencies for both client and server:

```bash
npm install
```

This will install dependencies in the root, client, and server workspaces.

### 5. Run Database Migrations

```bash
npm run migrate --workspace=server
```

### 6. Start the Development Servers

Run both the client and server in development mode:

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend dev server on http://localhost:5173

Alternatively, run them separately:

```bash
# Terminal 1 - Backend
npm run dev:server

# Terminal 2 - Frontend
npm run dev:client
```

### 7. Open the Application

Navigate to http://localhost:5173 in your browser.

## Available Scripts

### Root Level

- `npm run dev` - Run both client and server in development mode
- `npm run dev:client` - Run only the frontend
- `npm run dev:server` - Run only the backend
- `npm run build` - Build both client and server for production
- `npm run test` - Run tests for all workspaces
- `npm run lint` - Lint all workspaces
- `npm run format` - Format code in all workspaces

### Client Workspace

```bash
cd client
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Run Prettier
```

### Server Workspace

```bash
cd server
npm run dev          # Start with ts-node-dev (hot reload)
npm run build        # Compile TypeScript
npm run start        # Start production server
npm run migrate      # Run database migrations
npm run lint         # Run ESLint
npm run format       # Run Prettier
```

## Development Workflow

### Creating a New Feature

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Implement the feature following the project structure
3. Test your changes
4. Commit with conventional commit messages: `feat: add new feature`
5. Push and create a pull request

### Commit Message Convention

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## API Documentation

The backend API follows RESTful conventions. Key endpoints:

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Notes
- `GET /api/notes` - Get all notes (paginated)
- `GET /api/notes/:id` - Get a single note
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/search?q=query` - Search notes

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Helmet security headers
- Input validation and sanitization
- Rate limiting (coming soon)
- End-to-end encryption (Phase 3)

## Testing

```bash
# Run all tests
npm test

# Run tests for specific workspace
npm test --workspace=client
npm test --workspace=server
```

## Building for Production

```bash
# Build both client and server
npm run build

# Build individually
npm run build:client
npm run build:server
```

## Deployment

Detailed deployment instructions coming soon.

## Troubleshooting

### Port Already in Use

If you get a port conflict error:
- Change `PORT` in `.env` for the backend
- Vite will automatically use an available port or you can configure it in `vite.config.ts`

### Database Connection Issues

- Ensure PostgreSQL is running
- Verify database credentials in `.env`
- Check that the database exists

### Module Not Found Errors

- Run `npm install` from the root directory
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`

## Contributing

Contributions are welcome! Please read the contributing guidelines before submitting pull requests.

## License

MIT

## Acknowledgments

Inspired by [Notesnook](https://notesnook.com/) - an excellent privacy-focused note-taking app.

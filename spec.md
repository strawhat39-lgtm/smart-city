# System Specification Document: Smart City Waste Management Dashboard

## 1. Project Scope Assessment
**Current State:** **Frontend-only**

The repository contains a functional frontend application built with React and Vite. There is currently **no backend implementation** (no API server, database, or external backend logic). All operational logic, including data simulation and AI integration, is handled entirely within the client-side code. While `express` is listed in `package.json`, there are no server-side entry points or files utilizing it.

## 2. Tech Stack Identification

| Category | Technology | Usage/Rationale |
| :--- | :--- | :--- |
| **Core Framework** | React 19 | Chosen for component-based UI development. |
| **Build Tool** | Vite 6 | Provides a fast development environment and optimized production builds. |
| **Language** | TypeScript | Ensures type safety for data models like Bins, Trucks, and Alerts. |
| **Styling** | TailwindCSS 4 | Utility-first CSS framework for rapid and modern UI design. |
| **Animations** | Motion (Framer) | Used for smooth UI transitions and ambient background effects. |
| **Icons** | Lucide React | Modern icon library for dashboard navigation and status indicators. |
| **Mapping** | Leaflet / React Leaflet | Used for the "Live Map" view to visualize bin locations and truck movements. |
| **Charts** | Recharts | Handles data visualization in the Analytics view. |
| **AI Integration** | @google/genai | Directly connects to Google Gemini API for generating system insights. |
| **Routing** | React Router 7 | Manages navigation between the Landing page and the Dashboard. |

## 3. Frontend Architecture Breakdown

### UI Architecture & Component Hierarchy
The application follows a modular component structure:
- **Pages:**
  - `Home.tsx`: Premium landing page with feature highlights.
  - `Dashboard.tsx`: The main application hub managing state and view switching.
- **Component Categories:**
  - `ai/`: Handles AI integration and insight generation.
  - `alerts/`: Displays and manages critical system alerts.
  - `analytics/`: Visualizes historical/simulated data peaks using Recharts.
  - `map/`: Renders interactive Leaflet maps.
  - `layout/`: Core UI shell components (Sidebar, TopNav).
  - `ui/`: Generic reusable components (Button, Card, Badge).

### State Management
- **Local Reactive State:** Managed primarily in `Dashboard.tsx` using `useState`.
- **Real-time Simulation:** A central `useEffect` hook in `Dashboard.tsx` runs a 3-second interval to simulate bin fill level increases and truck movements.
- **No Global Store:** The project does not currently use Redux, Zustand, or Context API for cross-page state; state is passed via props.

### Routing
- `/` (Home): Landing page.
- `/dashboard` (Dashboard): Main application interface.

## 4. Directory & File Map

```text
frontend/
â”œâ”€ src/
â”‚   â”œâ”€ components/    # Feature-specific and generic UI components
â”‚   â”œâ”€ lib/           # Core logic, utilities, and mock data definitions
â”‚   â”‚   â””â”€ mockData.ts # Primary source of truth for the system state
â”‚   â”œâ”€ pages/         # High-level page views (Home, Dashboard)
â”‚   â”œâ”€ types/         # TypeScript interfaces (Bin, Alert, Truck)
â”‚   â”œâ”€ App.tsx        # Main routing configuration
â”‚   â””â”€ main.tsx       # Application entry point
â”œâ”€ vite.config.ts     # Build settings and API key configurations
â””â”€ package.json       # Project dependencies and script definitions
```

## 5. Operational Logic

1.  **Initialization:** On loading the Dashboard, the system imports `initialBins`, `initialAlerts`, and `initialTrucks` from `src/lib/mockData.ts`.
2.  **Data Loop:** The `Dashboard` component initializes a `setInterval`. Every 3 seconds:
    - Bin fill levels are randomly incremented (accelerated by a "stress multiplier").
    - If a bin exceeds 85%, a new `Alert` is generated and prepended to the activity feed.
    - Trucks update their coordinates randomly to simulate movement on the map.
3.  **AI Insight Generation:** When a user submits a query in the AI tab:
    - The client-side `AIInsights` component aggregates current bin/alert counts.
    - A request is sent directly to the Gemini API via `@google/genai`.
    - The response is rendered using a simple markdown-to-JSX parser.

## 6. API & Data Gap Analysis

The following elements are currently mocked or lack a functional backend:

- **Mocked JSON Data:** All `Bin`, `Truck`, and `Alert` data is hardcoded in `src/lib/mockData.ts`. No external API calls are made to fetch real infrastructure data.
- **Data Persistence:** Bin status updates (like marking alerts as read) are lost upon page refresh as there is no database.
- **Authentication:** The project lacks a login/signup flow or session management.
- **Environmental Dependency:** The `AIInsights` component expects `process.env.GEMINI_API_KEY`, which must be supplied at build time via a `.env` file or environment configuration.
- **Missing Endpoints:**
    - `GET /api/bins`: Required to replace `mockData.ts`.
    - `POST /api/alerts/read`: Required to persist alert status.
    - `GET /api/trucks`: Required for actual GPS telemetry.

## 7. Setup & Execution

### Prerequisites
- Node.js (Latest LTS recommended)
- A valid Google Gemini API Key

### Installation
```powershell
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

### Configuration
Create a `.env` file in the `frontend` directory:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

### Running the Project
```powershell
# Start the development server
npm run dev
```
The application will be available at `http://localhost:3000`.

### Build for Production
```powershell
npm run build
```

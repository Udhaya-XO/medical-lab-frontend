# Medical Lab Booking | Frontend

**React · Vite · Axios · React Router**

A role-aware browser interface for a medical laboratory booking prototype. Patients can browse tests, reserve a time slot, track bookings and download completed reports. Technicians can filter requests, update status and upload reports.

> Development/learning project. Use synthetic test data only; this is not production clinical software.

## Workflows

| Patient | Technician |
| --- | --- |
| Register or log in | Log in to the technician dashboard |
| Select a test and available time slot | Filter bookings by status and search by patient |
| Review booking status | Mark tests completed |
| Download completed reports | Upload a report file |

## Architecture

```mermaid
flowchart LR
    Browser["React + Vite UI"] --> Router["Role-aware routes"]
    Router --> Patient["Patient views"]
    Router --> Technician["Technician views"]
    Patient --> API["Axios REST client"]
    Technician --> API
    API --> Backend["Spring Boot API"]
    Backend --> DB["Configured database"]
```

The [companion backend](https://github.com/Udhaya-XO/medical-lab-backend) contains the API service. Route checks in this frontend are navigation helpers, not a security boundary; production authorization must be enforced by the backend.

## Local setup

Prerequisites: Node.js 20.19+ or 22.12+ and npm. Start the companion backend with a local development database first.

```bash
git clone https://github.com/Udhaya-XO/medical-lab-frontend.git
cd medical-lab-frontend
npm ci
cp .env.example .env.local
npm run dev
```

Open the Vite URL printed in the terminal (normally http://localhost:5173). The default API base is `http://localhost:8080/api`. Set `VITE_API_BASE_URL` in `.env.local` if your development backend uses a different address. Do not put credentials in Vite environment variables.

```bash
npm run build    # compile into dist/
npm run preview  # preview compiled output
npm run lint     # run static lint checks
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Browser routes and role-specific navigation |
| `src/pages/` | Login, registration, bookings, reports and dashboards |
| `src/api/` | REST calls for auth, laboratory tests, bookings and reports |
| `src/components/` | Navigation and view styles |
| `.env.example` | Safe local API configuration |

## Verification and limitations

**Local verification — 24 December 2026**

| Check | Result |
| --- | --- |
| Clean dependency restore (`npm ci --ignore-scripts`) | Passed; 184 packages installed |
| Static lint (`npm run lint`) | Passed after correcting two original dashboard effect issues |
| Production compilation (`npm run build`) | Passed; 108 modules transformed using Vite 7.3.0, Node.js 24.24.0 |

The imported application source and dependency lock were inspected for this portfolio copy. The two lint errors were corrected by loading booking state asynchronously and discarding stale responses when a view unmounts. Existing client-side role checks and registration forms demonstrate workflow design, not production authorization. Use a synthetic dataset, and implement server-side authorization, validated file uploads, hardened session handling and audit logging before any real-world medical use. The companion backend's API paths and local CORS origin were reviewed for compatibility. Live browser-to-backend API calls and deployment have not been tested.

## Provenance

Curated from the original [DINO-XO/MEDICAL-LAB-FRONT](https://github.com/DINO-XO/MEDICAL-LAB-FRONT) project. The original project remains unchanged. This repository preserves its React pages, components and REST client; deployment-specific Firebase configuration, CI/CD deploy workflows, generated builds and vendored dependencies are excluded. API endpoints now default to local development and are configurable; sensitive response data is not logged or stored wholesale. Dependencies are restored using the original package lock. This is a source snapshot, not a migration of the original Git history.

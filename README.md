# CampusFix – Smart Campus Issue Management System

CampusFix is a web-based application that helps college students report campus problems without needing to know which department is responsible for resolving them.

Students can report issues such as broken fans, damaged benches, projector failures, Wi-Fi problems, water leakage, and cleanliness concerns.

A built-in **rule-based decision engine** analyzes each report and automatically:

- Assigns the responsible department (Electrical, Plumbing, IT/Network, Housekeeping, Safety, etc.).
- Detects priority (Low, Medium, High, or Emergency).
- Explains why a particular priority was selected.
- Recommends the next action for the responsible department.

CampusFix uses a rule-based decision engine, not an external AI API or machine-learning model.

## Modules

| Module | What it does |
|---|---|
| **Dashboard** | Displays campus issue statistics and recent reports. |
| **Report Issue** | Allows students to submit campus problems with relevant details. |
| **Track Issue** | Helps students check the status of reported issues. |
| **Admin** | Allows administrators to view reports and update their statuses. |
| **Analytics** | Displays summaries and statistics about reported issues. |

## How the Decision Engine Works

1. A student submits an issue.
2. The decision engine analyzes the issue category, urgency, and description.
3. The system suggests the responsible department.
4. It assigns a priority level.
5. It explains the reason for the priority.
6. It recommends an action for handling the issue.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Application logic and type safety |
| Vite | Development server and build tool |
| CSS / Tailwind CSS | Styling and responsive design |
| LocalStorage | Saving data in the browser |

## How to Run

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ashwinikorde10/CampusFix.git
   ```

2. Open the project directory:

   ```bash
   cd CampusFix
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## How to Test

1. **Dashboard:** Check the issue statistics and recent reports.
2. **Report Issue:** Submit a new campus issue.
3. **Decision Engine:** Check the automatically suggested department, priority, explanation, and recommended action.
4. **Track Issue:** Use an issue ID to check the report status.
5. **Admin:** Update the status of a reported issue.
6. **Analytics:** Check the issue statistics and summaries.
7. **Persistence:** Refresh the browser and check whether saved reports remain available.

## How to Build

To create a production build, run:

```bash
npm run build
```

Vite generates the production files in the `dist` folder.

## How to Deploy

CampusFix can be deployed using a static hosting platform such as:

- **Netlify:** Deploy the generated `dist` folder.
- **Vercel:** Connect the GitHub repository and configure the build command as `npm run build` and output directory as `dist`.
- **GitHub Pages:** Configure a deployment workflow for the Vite application.

## Project Structure

```text
CampusFix/
│
├── index.html
├── package.json
├── package-lock.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── decisionEngine.ts
│   ├── demoData.ts
│   └── components/
│       ├── AdminView.tsx
│       ├── AnalyticsView.tsx
│       ├── DashboardView.tsx
│       ├── ReportView.tsx
│       ├── TrackView.tsx
│       └── ui.tsx
│
└── README.md
```

## Current Limitations

- Data is stored in browser LocalStorage.
- Data is not automatically shared between different devices or browsers.
- The current version does not include centralized database storage.
- The decision engine uses predefined rules rather than an external AI model.

## Future Scope

- Student and administrator authentication.
- Centralized database integration.
- Real-time notifications.
- Image uploads for reported issues.
- Advanced analytics and reporting.
- AI-powered issue classification in a future version.

## Notes for Judges

- The decision engine is deterministic and rule-based.
- Decisions are explainable, with reasons displayed to users.
- LocalStorage provides browser-based data persistence.
- The application is designed to make campus issue reporting more organized and transparent.

## Project Information

**Project Name:** CampusFix  
**Category:** Smart Campus  
**Project Type:** Web Application  
**GitHub Repository:** https://github.com/ashwinikorde10/CampusFix

---

*CampusFix – Making campus problem reporting smarter, simpler, and more organized.*
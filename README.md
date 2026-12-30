# The Daily Edit

A personal event planner built with React and Vite for the HyperionDev React App capstone. The agenda lists upcoming events in date and time order. You can add, edit and delete events, review past plans and open Help from the fixed header.

## Run the project

Use Node.js and npm. The project was tested with Node.js 24.20.0 and npm 11.19.0. No API keys or environment files are required.

Open a terminal in the folder containing `package.json`. Install the dependencies and start Vite.

```sh
npm install
npm run dev
```

Open the Local address printed in the terminal, usually [localhost on port 5173](http://localhost:5173/). Use Vite to load the JSX files. Keep the terminal running while you use the app. Press Control + C to stop it.

## Try the planner

**Use fictional details and a made-up password.** This is a front-end exercise. React holds the accounts, plain-text practice passwords and events in memory in the current tab. Refreshing or closing it clears everything. There is no server, database or secure authentication.

1. Register with a name, email address, unique username and password. Choose **Log in** and enter the same username and password. Both are case-sensitive.
2. Choose **Add event**. Enter a name, date and local time. Description and location are optional. Choose **Save event**.
3. Add an earlier appointment and check that the nearest upcoming event appears first. Choose **View past** for events whose start times have passed.
4. Choose **Edit** to change the time, then **Save changes**. Try **Delete** and **Cancel** before using **Confirm delete**.
5. Log out and register another account without refreshing. Each account should have its own agenda. Log back in as the original user to see the original plans.

## How it works

- `src/App.jsx` switches between the account forms, dashboard, event form and Help.
- `UserProvider` shares the registered accounts and current user. `EventProvider` shares the events through a separate React context.
- `src/pages/AddEvent.jsx` uses the same controlled form for new events and edits. An edit keeps the original event ID.
- `src/pages/Dashboard.jsx` filters events by username, sorts by local start time and uses `map()` to display the list. It checks the time every minute while open.
- `src/App.css` and `src/index.css` control the layout, including the smaller screen layout.

## Checks

Run `npm run lint` to check the code and `npm run build` to create the production build. To check validation, try a blank name, an invalid email, a username already registered in this tab and an incorrect password.

## References and AI acknowledgement

- HyperionDev (2025), *Capstone Project – React App*, pages 2–3. Assignment requirements.
- GitHub, *Git Cheat Sheet*. Course reading for staging changes and making commits.
- Earlier HyperionDev exercises on React state, form validation and Context informed the component structure.
- OpenAI ChatGPT and Codex provided step-by-step guidance, code examples and debugging help. Codex also wrote and edited project code directly, including parts of login, the event form, agenda, navigation, Help, styling and the original SVG illustration. It completed the remaining implementation, ran checks and prepared this README.

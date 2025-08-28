# Hairscope Lab Entry System

An authentication-gated learning lab UI for selecting technology labs. Users log in with a password, see a session countdown, and browse a grid of technology cards. Built with React (CRA) and lucide-react icons.

### Author
- **Manjeet** — <manjeet13804@gmail.com>

### What I built
- **Login flow** with password validation and show/hide toggle
- **Animated login** transition and decorative UI elements
- **Session timer** with auto-expiry/logout and messaging
- **Lab dashboard** listing technologies as cards with categories
- **Responsive UI** with focus rings and accessible labels

### Tech stack used
- **React** `^19.1.1` (Create React App)
- **React DOM** `^19.1.1`
- **react-scripts** `5.0.1`
- **lucide-react** `^0.542.0` for icons
- Testing: **@testing-library/react**, **@testing-library/jest-dom**, **@testing-library/user-event**, **@testing-library/dom**
- Modern React hooks: `useState`, `useEffect`, `useMemo`, `useCallback`

### Project structure
```
lab_entry_system/
  public/
  src/
    App.js
    index.css
  package.json
  README.md
```

Key file: `src/App.js` defines the login screen, session logic, and lab grid.

### Configuration
Edit `CONFIG` in `src/App.js`:
- `password`: default `zicops123`
- `sessionDurationMinutes`: default `10`
- `animationDuration`: default `2000` ms

Security note: The password is currently hardcoded for demo/internal use. For production, move auth to a backend and never store secrets in client code.

### Run locally
Prerequisites: Node.js 18+ and npm.

1) Install dependencies
```bash
npm install
```
2) Start the dev server
```bash
npm start
```
3) Open the app at http://localhost:3000

### How to use
1) On the login screen, enter the password (default: `zicops123`).
2) Click "Access Lab". An animation plays; you are redirected to the dashboard.
3) The session timer (top-right) counts down from the configured minutes.
4) Browse technology cards and click one to start a lab (currently logs to console).
5) Click "Exit Lab" to log out or wait for the session to expire.

### Assumptions
- Demo-only authentication: password is client-side for demonstration.
- No backend/API calls; technology card clicks log to console.
- UI classes rely on standard CSS provided by CRA plus inline utility-like class names in JSX for structure and semantics.
- Screenshots are stored in `public/screenshots/` for easy static serving by CRA.

### Screenshots / GIFs
Place your images under `public/screenshots/` so they render on GitHub and are served by CRA, then adjust names below if different.

![Login (visible)](public/screenshots/login-visible.png)

![Login (hidden)](public/screenshots/login-hidden.png)

![Dashboard](public/screenshots/dashboard.png)

### Available npm scripts
The following CRA scripts remain available for development and deployment.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.
### screenshots
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

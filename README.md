# sonar-demo

A minimal React app with intentional code issues, built to demo SonarQube Cloud analysis.

## Intentional issues planted for Sonar to catch

| File | Issue | Category |
|------|-------|----------|
| `App.jsx` | Hardcoded API key | 🔴 Security Hotspot |
| `App.jsx` | Unused variable `unusedConfig` | 🟡 Code Smell |
| `App.jsx` | Empty catch block | 🟡 Code Smell |
| `App.jsx` | `dangerouslySetInnerHTML` with user input | 🔴 Vulnerability (XSS) |
| `UserCard.jsx` | Duplicate variable `fullName` / `displayName` | 🟡 Code Smell |
| `api.js` | HTTP instead of HTTPS | 🔴 Security Hotspot |
| `api.js` | Deeply nested logic (high cognitive complexity) | 🟡 Code Smell |
| `api.js` | Dead code (`deleteUser` never called) | 🟡 Code Smell |

## How to run locally

```bash
npm install
npm run dev
```

## How to connect to SonarCloud

1. Go to https://sonarcloud.io and sign in with GitHub
2. Click "+" → "Analyse new project" → select this repo
3. Edit `sonar-project.properties` with your GitHub username
4. Follow SonarCloud's setup wizard - it will give you a token and a GitHub Action to add
5. Push to main and watch the scan run

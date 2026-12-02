# Aachal Pandey — Portfolio

A responsive React + Vite portfolio with one homepage and two distinct career pathways: IT/Cloud and Electrical & Electronics Engineering.

## Included
- IT and EEE profile sections
- Resume download links (IT DOCX and EEE PDF)
- Skills, projects, internships, certifications and contact details
- Responsive white minimalist design

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

The production website is created in the `dist` folder.

## Push to GitHub

Create a new **public** repository named `aachal-portfolio` on GitHub. Do not initialize it with a README, license or .gitignore.

Then run these commands in the project folder:

```bash
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/aachalpaandey9297-dev/aachal-portfolio.git
git push -u origin main
```

If Git says that `origin` already exists, run:

```bash
git remote set-url origin https://github.com/aachalpaandey9297-dev/aachal-portfolio.git
git push -u origin main
```

## Deploy with Netlify

1. Sign in at https://app.netlify.com/ using GitHub.
2. Choose **Add new project** → **Import an existing project**.
3. Select the `aachal-portfolio` GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Select **Deploy**.

Netlify will provide a public website URL. Every later push to the connected GitHub repository can trigger a new deployment.

## Before publishing
Review the phone number, email, dates and resume files. The contact details and resume content in this starter were taken from the uploaded resumes. The IT resume is supplied as a DOCX and the EEE resume as a PDF.

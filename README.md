<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1lHkblXsIlFNw3Zz_E4H_gLQuJDu3-mEO

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Log in to Vercel and click "Add New...".
3. Select "Project" and import your GitHub repository.
4. Vercel will automatically detect Vite and configure the build settings.
5. Add your `GEMINI_API_KEY` in the Vercel project settings (Environment Variables).
6. Click "Deploy".


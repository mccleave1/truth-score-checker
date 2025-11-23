# Vercel Deployment Guide for Truth Score Checker

This guide provides step-by-step instructions to deploy the Truth Score Checker application to Vercel for a permanent, stable website. This will give you a professional URL that you can use for your auction, investor presentations, and sales calls.

## Step 1: Create a GitHub Repository

1.  **Go to GitHub:** [https://github.com/new](https://github.com/new)
2.  **Repository Name:** `truth-score-checker` (or any name you prefer)
3.  **Description:** A constitutional instrument for AI integrity—detecting hallucinations, anchoring truth, and restoring trust in machine-generated text.
4.  **Visibility:** Public
5.  **Click "Create repository"**

## Step 2: Push the Code to Your GitHub Repository

Once you have created the repository, you will see instructions on the GitHub page. Follow the section titled "…or push an existing repository from the command line".

1.  **Copy the two lines of code provided by GitHub.** They will look like this:

    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/truth-score-checker.git
    git push -u origin main
    ```

2.  **I have already prepared a Git repository for you.** You will need to run these commands in your own terminal, in the `/home/ubuntu/vercel-deployment` directory.

## Step 3: Deploy to Vercel

1.  **Go to Vercel:** [https://vercel.com/new](https://vercel.com/new)
2.  **Sign in with your GitHub account.**
3.  **Import Your Git Repository:**
    *   Click "Continue with GitHub".
    *   Select the `truth-score-checker` repository you just created.
4.  **Configure Your Project:**
    *   **Project Name:** Vercel will automatically use your repository name.
    *   **Framework Preset:** Vercel should automatically detect it as a Vite project. If not, select "Vite".
    *   **Build and Output Settings:** These should be automatically configured. The `vercel.json` file I created will handle the build process.
    *   **Environment Variables:** This is the most important step. You need to add the following environment variables:
        *   `OPENAI_API_KEY`: Your OpenAI API key.
        *   `DATABASE_URL`: Your PostgreSQL database connection string.
        *   `JWT_SECRET`: A long, random string for signing JWTs.

5.  **Click "Deploy"**

## Step 4: Verify Your Deployment

Vercel will now build and deploy your application. This may take a few minutes. Once it is complete, you will be given a permanent URL (e.g., `https://truth-score-checker-your-username.vercel.app`).

1.  **Visit the URL** to ensure the application is working correctly.
2.  **Test the functionality:**
    *   Register a new user.
    *   Log in and log out.
    *   Submit text for analysis.
    *   Verify that you receive a truth score.

## Next Steps

Once you have a working Vercel URL, you can:

*   **Update all your sales materials** with the new, permanent URL.
*   **Purchase a custom domain** (e.g., `truthscore.ai`) and link it to your Vercel project for a more professional appearance.
*   **Share the URL** with investors, potential buyers, and partners.

This Vercel deployment will provide a stable, professional, and cost-effective solution for showcasing the Truth Score Checker. If you have any questions during the process, please let me know!

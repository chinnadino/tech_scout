# TechScout: Technical Truth Engine

TechScout is a high-performance, information-dense technical registry and analytical engine designed for the Indian consumer electronics market. Built with Next.js 15 and Google Genkit, it dismantles specification obfuscation by providing raw engineering data and AI-driven technical audits.

## 🚀 Getting Started

Follow these steps to run the project locally in VS Code.

### 1. Prerequisites
- **Node.js**: Version 18.x or higher.
- **NPM**: Included with Node.js.
- **VS Code**: Recommended editor.

### 2. Installation
Open your terminal in the project root and install the required packages:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add your Google AI (Gemini) API key. This is required for the AI Technical Audit features.
```env
GOOGLE_GENAI_API_KEY=your_actual_api_key_here
```
*You can obtain a key from the [Google AI Studio](https://aistudio.google.com/).*

### 4. Running the Application
Start the development server:
```bash
npm run dev
```
The application will be accessible at `http://localhost:9002`.

### 5. Running Genkit UI (Optional)
To debug AI flows and view traces:
```bash
npm run genkit:dev
```

## 🌐 Deployment (Vercel)

Deploying TechScout to Vercel is highly efficient for Next.js 15 applications.

### 1. Push to GitHub
Initialize a git repository and push your code to GitHub:
```bash
git init
git add .
git commit -m "initial commit"
# Create a repository on GitHub and link it
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Connect to Vercel
1. Log in to [Vercel](https://vercel.com/).
2. Click **"Add New"** > **"Project"**.
3. Import your GitHub repository.

### 3. Configure Environment Variables
In the Vercel deployment settings, add your API key:
- **Key**: `GOOGLE_GENAI_API_KEY`
- **Value**: `your_actual_api_key_here`

### 4. Deploy
Click **"Deploy"**. Vercel will automatically detect the Next.js 15 configuration and build the application.

## 🛠 Technical Stack
- **Framework**: Next.js 15 (App Router)
- **AI Orchestration**: Google Genkit
- **LLM**: Gemini 2.5 Flash
- **Styling**: Tailwind CSS & ShadCN UI
- **Language**: TypeScript
- **Deployment**: Vercel / Firebase App Hosting

## 📖 Project Documentation
For a deep dive into the system architecture, market analysis, and testing protocols, refer to the exhaustive [documentation.md](./documentation.md) file. This document serves as a full technical thesis for the project.

## 🏗 Key Features
- **Polymorphic Registry**: Handles diverse hardware categories (Smartphones/Laptops) in a unified schema.
- **AI Technical Audit**: Grounded synthesis of engineering metrics using Gemini.
- **Comparison Matrix**: Persistent, URL-based side-by-side technical alignment.
- **Industrial UI**: High-density typography and data-first layout for professional use.
- **Indian Market Focus**: Regional pricing (INR) and verified retail portal integration.

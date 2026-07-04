# Premium Data Engineer Portfolio Website

A highly-optimized, modern, and interactive portfolio website designed specifically for Data Engineers. Built with Next.js 14, Tailwind CSS, Framer Motion, and TypeScript.

---

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, React server/client components)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (smooth transitions, typewriter text, and scroll triggers)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theme**: Client-side theme provider with persistent LocalStorage and system preference detection (no flash of unstyled content)

---

## 🛠️ Local Development Setup

Follow these steps to run the portfolio on your local machine:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation
1. **Clone or navigate to the project directory:**
   ```bash
   cd /home/sourabh/Projects/DataEngineerPortfolio
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the template `.env.example` file and create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```
   Modify `NEXT_PUBLIC_FORMSPREE_KEY` with your Formspree form ID to receive direct emails.

4. **Add Personal Assets:**
   - Place your resume PDF in the `public` directory as `resume.pdf`.
   - Place your Open Graph share preview image in the `public` directory as `og-image.png`.

5. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

---

## 📦 Production Builds

To compile and verify the build quality for production:

1. **Verify compilation & build assets:**
   ```bash
   npm run build
   ```
2. **Run lint checks:**
   ```bash
   npm run lint
   ```

---

## 🔗 Deployment

This application is ready to deploy on **Vercel** with one click:
1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Select your repository and click **Deploy**.
4. Configure the environment variable `NEXT_PUBLIC_FORMSPREE_KEY` in Vercel's environment settings.
5. Set up a custom domain (e.g., `sourabhsavre.dev`) in Vercel settings.

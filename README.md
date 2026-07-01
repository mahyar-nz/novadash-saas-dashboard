# NovaDash

NovaDash is a polished full-stack SaaS dashboard portfolio sample built with Next.js, TypeScript, Tailwind CSS, API routes, JWT authentication, MongoDB/Mongoose support, and Recharts.

This project was built as a full-stack SaaS dashboard portfolio sample.

## Features

- Modern SaaS landing page with hero, CTAs, feature cards, pricing preview, testimonials, and footer
- Register, login, logout, JWT auth, hashed passwords, protected dashboard routes
- MongoDB auth with Mongoose when environment variables are provided
- Demo/fallback mode when MongoDB is not configured
- Protected admin dashboard with sidebar, topbar, KPI cards, charts, recent activity, and customers
- Analytics page with revenue, traffic, device, and growth charts
- Customers page with search, status badges, realistic mock data, empty state, and pagination UI
- Profile page with user details and editable form UI
- Settings page with general, notification, security, and theme controls
- Responsive mobile layout with collapsible sidebar
- Dark/light mode toggle

## Tech Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Node.js API routes
- MongoDB with Mongoose
- JWT authentication
- bcrypt-compatible password hashing with bcryptjs
- Recharts
- Lucide React icons

## Screenshots

Add screenshots here after running the project:

- Landing page
- Login page
- Dashboard
- Analytics
- Customers
- Profile
- Settings

## Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file:

```bash
MONGODB_URI=
JWT_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

If `MONGODB_URI` is empty, NovaDash runs in demo mode so the portfolio preview still works.

## Demo Credentials

```text
email: demo@novadash.com
password: Demo1234
```

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add `MONGODB_URI`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL` in Vercel project settings.
4. Deploy.

For a quick portfolio preview, you can deploy without MongoDB and use the built-in demo account.

## Project Structure

```text
app/
components/
components/ui/
data/
hooks/
lib/
models/
types/
```

## Notes

The dashboard uses mock analytics and customer data for presentation. Authentication is fully wired through API routes and can use MongoDB when configured.

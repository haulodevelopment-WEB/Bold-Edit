# Bold Edit

Static frontend and Spring Boot backend for **Bold Edit** ([https://boldedit.in](https://boldedit.in)).

## Repository Structure

```text
Bold-Edit/
├── frontend/          # Static HTML, CSS, JS, images, fonts, icons (deployed to GitHub Pages)
├── backend/           # Spring Boot 3.5 (Java 21) backend application
├── .github/workflows/ # GitHub Actions workflow for GitHub Pages (static.yml)
├── CNAME              # Custom domain: boldedit.in
└── README.md
```

## Running the Static Frontend Locally

Serve `frontend/` with any static HTTP server, for example:

```bash
cd frontend
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Running the Spring Boot Backend Locally

```bash
cd backend
chmod +x mvnw
./mvnw spring-boot:run
```

## Features Requiring Backend Deployment

- Contact form submission persistence (`/contact`)
- Admin authentication & dashboard (`/admin/login`, `/admin/dashboard`)
- Dynamic portfolio, services, and brand management via database/REST APIs
- Media file uploads

Configure the backend API URL in `frontend/assets/js/config.js` once deployed.

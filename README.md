# EscapeHQ - Escape Room Booking System 🧩

Welcome to **EscapeHQ**, a complete end-to-end Full Stack Web Application designed to streamline the management of Escape Room Challenges. Whether you are an organizer managing rooms or a player teaming up to take on a challenge, EscapeHQ provides a seamless, modern experience.

---

## 🌟 Key Features

### 👤 Player & Team Management
- **Player Registration:** Players can register to participate in escape room challenges.
- **Team Formation:** Players can group into teams. A player can only belong to one team at a time.
- **Team Insights:** View all teams and their respective members from a centralized dashboard.

### 🚪 Escape Room Catalog
- **Room Details:** Administrators can define escape rooms with specific capacities, difficulties (Easy, Medium, Hard), and durations.
- **Available Challenges:** Players can browse through the catalog of available escape rooms before making a booking.

### 📅 Advanced Booking System
- **Slot Reservation:** Teams can book available escape rooms.
- **Conflict Prevention:** The system automatically prevents duplicate bookings and overlapping time slots for the same room.
- **Capacity Validation:** Ensures that a team's size does not exceed the escape room's maximum capacity.
- **Flexible Cancellations:** Teams can cancel upcoming bookings, freeing up the slot for others.

### 🏆 Challenge Execution & Leaderboard
- **Challenge Logging:** After completing an escape room, the outcome (Success or Failure) and the completion time are logged.
- **Global Leaderboard:** Teams are ranked based on the number of successful escapes, followed by their fastest completion time.
- **Top Rooms:** The dashboard highlights the top 5 most successfully completed escape rooms.

---

## 🛠️ Technology Stack

### Frontend (User Interface)
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Styling:** Custom, premium Vanilla CSS with a modern Glassmorphism aesthetic.
- **Icons:** Lucide React

### Backend (API & Business Logic)
- **Language:** Python 3
- **Framework:** Flask (with Application Factory Pattern)
- **Database ORM:** SQLAlchemy
- **Database:** SQLite (Easily migratable to PostgreSQL/MySQL)
- **Architecture:** Layered Architecture (`Routes` -> `Services` -> `Models`)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites
- Node.js (v16+)
- Python (3.9+)

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Run the database seed script to generate sample data (Optional, but recommended for first-time setup):

```bash
python seed.py
```

Start the Flask development server:

```bash
python app.py
```

> **Note:** The backend API will be available at `http://localhost:5000/api`.

### 2. Frontend Setup

Open a *new* terminal window and navigate to the frontend directory:

```bash
cd frontend
```

Install the required Node dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

> **Note:** The frontend application will be available at `http://localhost:5173`.

---

## 🏗️ Project Structure

```text
EscapeRoom/
├── frontend/                 # React Application
│   ├── src/
│   │   ├── components/       # Reusable UI components (Sidebar, Modal, Layout)
│   │   ├── pages/            # Page views (Dashboard, Bookings, Teams, etc.)
│   │   ├── services/         # API integration (Axios)
│   │   ├── App.jsx           # Routing configuration
│   │   └── index.css         # Global Glassmorphism CSS design system
│   └── package.json
│
├── backend/                  # Flask Application
│   ├── app.py                # App factory and entry point
│   ├── config.py             # App and DB configuration
│   ├── database.py           # SQLAlchemy instance
│   ├── seed.py               # Database seeding script
│   ├── models/               # SQLAlchemy models (Player, Team, Room, etc.)
│   ├── routes/               # Blueprint API endpoints
│   ├── services/             # Business logic (Validation, Leaderboard sorting)
│   └── requirements.txt
│
└── README.md                 # Project documentation
```

---

## 🎨 Design Philosophy
EscapeHQ utilizes a custom, hand-crafted design system built on **Vanilla CSS**. It entirely avoids generic styling libraries in favor of a bespoke aesthetic. 
- **Glassmorphism:** Semi-transparent, blurred surfaces create a sense of depth.
- **Micro-animations:** Subtle hover effects and smooth transitions enhance interactivity.
- **Color Palette:** A premium dark-mode theme utilizing deep slate backgrounds with vibrant primary (blue) and secondary (pink) gradient accents.

---

## 📜 License
This project is licensed under the MIT License - see the LICENSE file for details.

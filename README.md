<p align="center">
  <img src="https://img.shields.io/badge/✦-Sui_or_Dhaga-8B1A1A?style=for-the-badge&labelColor=1a0505" alt="Sui or Dhaga" />
</p>

<h1 align="center">🧵 Sui or Dhaga</h1>
<h3 align="center"><em>Every Thread Tells a Story, Every Stitch is an Art</em></h3>

<p align="center">
  Premium handcrafted embroidery — where tradition meets artistry
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-Neon-336791?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/License-MIT-C9A84C?style=flat-square" alt="License" />
</p>

---

## ✨ About

**Sui or Dhaga** (Needle & Thread) is a full-featured e-commerce website for a premium handcrafted embroidery brand. The platform showcases traditional Indian embroidery styles — **Kashmiri, Chikankari, Phulkari, and Kantha** — and includes a complete admin panel for managing the store.

Built with **Next.js 16** and **PostgreSQL (Neon)**, the website features a rich, premium dark maroon & gold design aesthetic.

---

## 🎨 Features

### 🛍️ Customer-Facing

| Feature | Description |
|---------|-------------|
| **Homepage** | Stunning hero section, featured products, testimonials, and process showcase |
| **Collections** | Browse products by category with beautiful product cards |
| **Product Detail** | Full product pages with image gallery, sizing, and order form |
| **Custom Orders** | Submit custom embroidery requests with design preferences |
| **Contact Page** | Contact form, FAQ section, and direct contact links |
| **Responsive Design** | Fully responsive across all devices |

### 🔐 Admin Panel (`/admin`)

| Feature | Description |
|---------|-------------|
| **Dashboard** | Overview of products, orders, messages, and testimonials |
| **Product Management** | Add, edit, delete products with image uploads |
| **Order Management** | View and update status for custom & direct orders |
| **Messages** | Read and respond to customer messages |
| **Testimonials** | Add and manage customer reviews |
| **Site Settings** | Edit email, WhatsApp, and Instagram info (reflected site-wide) |

---

## 🛠️ Tech Stack

```
Frontend    →  Next.js 16 (Turbopack) + React 19
Styling     →  CSS Modules + Custom Design System
Database    →  PostgreSQL (Neon Serverless)
Auth        →  Cookie-based session authentication
Images      →  Stored as binary in PostgreSQL
Fonts       →  Playfair Display + Inter (Google Fonts)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **PostgreSQL** database (we recommend [Neon](https://neon.tech))

### Installation

```bash
# Clone the repository
git clone git@github.com:messi004/sui-or-dhaga.git
cd sui-or-dhaga

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your-secret-key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-password
```

### Database Setup

```bash
# Run migrations
node lib/migrate.js
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## 📁 Project Structure

```
sui-or-dhaga/
├── app/
│   ├── admin/            # Admin panel pages
│   │   ├── products/     # Product CRUD
│   │   ├── orders/       # Order management
│   │   ├── messages/     # Customer messages
│   │   ├── testimonials/ # Reviews management
│   │   └── settings/     # Site settings
│   ├── api/              # API routes
│   │   ├── products/     # Products CRUD API
│   │   ├── orders/       # Orders API
│   │   ├── testimonials/ # Testimonials API
│   │   ├── settings/     # Site settings API
│   │   └── ...
│   ├── collections/      # Product collections pages
│   ├── contact/          # Contact page
│   ├── custom-orders/    # Custom order page
│   ├── about/            # About page
│   └── page.js           # Homepage
├── components/
│   ├── Navbar.js         # Navigation bar
│   ├── Footer.js         # Dynamic footer
│   ├── ProductCard.js    # Product card component
│   └── ClientLayout.js   # Client-side layout wrapper
├── lib/
│   ├── db.js             # Database connection
│   ├── schema.sql        # Database schema
│   ├── migrate.js        # Migration script
│   └── session.js        # Session management
└── public/               # Static assets
```

---

## 🎭 Design System

The website uses a carefully crafted design language:

| Token | Value | Usage |
|-------|-------|-------|
| **Maroon** | `#8B1A1A` | Primary brand color |
| **Dark** | `#2C0A0A` | Backgrounds, depth |
| **Gold** | `#C9A84C` | Accents, highlights |
| **Cream** | `#FAF7F2` | Light backgrounds |

**Typography:** Playfair Display (headings) + Inter (body text)

---

## 📸 Embroidery Styles

- 🌸 **Kashmiri** — Intricate floral motifs from the valley
- 🪡 **Chikankari** — Delicate shadow work from Lucknow
- 🌼 **Phulkari** — Vibrant flower work from Punjab
- ✨ **Kantha** — Running stitch art from Bengal

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Made with ❤️ and thread by <strong>Sui or Dhaga</strong>
  <br/>
  <sub>Design & Development by <a href="https://messidev.in">Messi</a></sub>
</p>

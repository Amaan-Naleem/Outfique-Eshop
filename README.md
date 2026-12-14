<div align="center">

# OUTFIQUE

**A luxury fashion boutique built on Java Servlets, Hibernate and MySQL**

*Dress with intention.* Curated pieces, a refined shopping experience, and a staff panel for running the collection.

![Java](https://img.shields.io/badge/Java-Servlets-ED8B00?logo=openjdk&logoColor=white)
![Hibernate](https://img.shields.io/badge/Hibernate-4.3-59666C?logo=hibernate&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![GlassFish](https://img.shields.io/badge/Server-GlassFish-1a1712)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![NetBeans](https://img.shields.io/badge/IDE-NetBeans-1B6AC6?logo=apachenetbeanside&logoColor=white)

<br/>

<img src="docs/screenshots/banner.png" alt="Outfique boutique on desktop and mobile" width="100%"/>

</div>

---

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Database](#database)
- [Getting started](#getting-started)
- [API reference](#api-reference)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Features

### Boutique

- **Editorial design.** Cormorant Garamond headings, gold accents and a warm ivory palette across every page.
- **Shop with filters.** Filter by category, brand, model, colour, size, condition and price range, or search by keyword. Category tiles on the home page link straight to a filtered shop.
- **Product pages.** A gallery with Front, Back and Folded views, plus brand, model, colour, size and condition details, and similar pieces from the collection.
- **Cart.** Guests can fill a cart without an account. It's kept in the session and moves to their account when they sign in. You can change quantities, remove items, and see a live order summary. The bag in the header previews the cart on every page.
- **My Outfique.** A profile page showing the member's details and status.
- **Light and dark themes.** The choice is remembered between visits.
- **Responsive.** Works from a phone up to a wide desktop.

### Accounts and security

- Sign up with a **6-digit email verification code** that expires. A new code is sent automatically if the old one has expired.
- Passwords hashed with **PBKDF2**
- Database credentials read from **environment variables** instead of the code
- Servlet filters guard the account and admin pages, and keep signed-in users off the sign-in and sign-up pages

### Admin panel

- A separate staff sign-in page
- Add products in three steps (imagery, details, stock) with a main photo and two gallery photos
- Brand and model lists that depend on each other, plus colour, size, condition and status selectors loaded from the database
- Dashboard and product management views

---

## Screenshots

### Shop and product page

| The Boutique | Product details |
|:-:|:-:|
| <img src="docs/screenshots/shop.png" alt="Shop with filters"/> | <img src="docs/screenshots/product-details.png" alt="Product details"/> |

<details>
<summary><b>View the full product page</b></summary>
<br/>
<img src="docs/screenshots/product-details-full.jpg" alt="Full product page" width="100%"/>
</details>

### Cart and profile

| Your Cart | My Outfique |
|:-:|:-:|
| <img src="docs/screenshots/cart.png" alt="Cart"/> | <img src="docs/screenshots/my-profile.png" alt="My profile"/> |

### Dark theme

<img src="docs/screenshots/product-dark.png" alt="Product page in dark theme" width="100%"/>

### Mobile

<p align="center">
  <img src="docs/screenshots/mobile-home.png" alt="Mobile home" width="30%"/>
  &nbsp;
  <img src="docs/screenshots/mobile-shop.png" alt="Mobile shop" width="30%"/>
  &nbsp;
  <img src="docs/screenshots/mobile-product.png" alt="Mobile product" width="30%"/>
</p>

### Sign in, sign up and verification

| Sign in | Create account | Verify account |
|:-:|:-:|:-:|
| <img src="docs/screenshots/sign-in.png" alt="Sign in"/> | <img src="docs/screenshots/sign-up.png" alt="Sign up"/> | <img src="docs/screenshots/verify-account.png" alt="Verify account"/> |

### Admin panel

| Admin access | Dashboard |
|:-:|:-:|
| <img src="docs/screenshots/admin-sign-in.png" alt="Admin sign in"/> | <img src="docs/screenshots/admin.png" alt="Admin dashboard"/> |

<img src="docs/screenshots/admin-add-product.png" alt="Add a product" width="100%"/>

---

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java EE Servlets (`@WebServlet`, `@WebFilter`) |
| ORM | Hibernate 4.3 (annotations, Criteria API) with a c3p0 connection pool |
| Database | MySQL 8 (Connector/J 8.4) |
| JSON | Gson 2.11 |
| Mail | JavaMail 1.6 over Gmail SMTP |
| Frontend | HTML5, CSS3, vanilla JavaScript using `fetch` |
| Fonts | Cormorant Garamond, Italiana, Montserrat, Jost |
| Server | GlassFish |
| Build | NetBeans / Apache Ant |

---

## Architecture

```
 Browser (HTML + CSS + vanilla JS)
        │   fetch() → JSON
        ▼
 ┌──────────────────────────────┐
 │  Servlet filters             │  SessionFilter, SignInFilter
 ├──────────────────────────────┤
 │  Controllers (servlets)      │  controller/*
 ├──────────────────────────────┤
 │  Hibernate entities          │  hibernate/*
 ├──────────────────────────────┤
 │  Helpers                     │  PasswordUtil, Mail, VerificationMail, Util
 └──────────────────────────────┘
        │
        ▼
     MySQL
```

---

## Project structure

```
Outfique/
├── src/java/
│   ├── controller/            # Servlets: auth, catalogue, search, cart, admin
│   ├── hibernate/             # Entities and HibernateUtil
│   ├── model/                 # PasswordUtil, Mail, VerificationMail, filters, Util
│   └── hibernate.cfg.xml
├── web/
│   ├── index.html             # Home
│   ├── product.html           # Shop
│   ├── single-product.html    # Product details
│   ├── cart.html
│   ├── my-profile.html
│   ├── signIn.html · signup.html · verify-account.html
│   ├── admin-signin.html · admin.html
│   ├── assets/
│   │   ├── Font End/css/      # Styles for each page
│   │   ├── Font End/js/       # UI behaviour
│   │   └── Back End/          # Scripts that call the servlets
│   └── product-images/<id>/   # Front View.png, Back View.png, Folded View.png
└── build.xml
```

---

## Database

| Table | Purpose |
|---|---|
| `product` | Name, description, price, stock quantity, and links to brand, model, category, colour, size, condition and status |
| `category` · `brand` · `model` · `color` · `size` | Catalogue lookups. Each model belongs to a brand |
| `condition` · `qualty` | Condition and quality grades |
| `status` | Product availability. The shop shows products with status id **2** (`In Stock`) |
| `user` | Customers, with a hashed password, verification code and code expiry |
| `admin` | Staff accounts |
| `cart` | Each customer's cart lines |

Hibernate maps every table from the entity classes, so you can generate the schema by setting `hibernate.hbm2ddl.auto` to `update` the first time you run the app.

---

## Getting started

### Prerequisites

- JDK 8 or newer
- NetBeans with GlassFish
- MySQL 8

### 1. Clone

```bash
git clone https://github.com/Amaan-Naleem/Outfique-Eshop.git
cd Outfique-Eshop
```

### 2. Create the database

```sql
CREATE DATABASE outfique;
```

Then add the lookup rows (categories, brands, models, colours, sizes, conditions and statuses). Make sure status id `2` has the value `In Stock`.

### 3. Set environment variables

The database connection is read from the environment:

| Variable | Default |
|---|---|
| `OUTFIQUE_DB_URL` | `jdbc:mysql://localhost:3306/outfique?useSSL=false&allowPublicKeyRetrieval=true` |
| `OUTFIQUE_DB_USER` | `root` |
| `OUTFIQUE_DB_PASSWORD` | *(required)* |

Set them in GlassFish under **Configurations → server-config → JVM Settings**, or in your shell before starting the server.

### 4. Configure mail

In `src/java/model/Mail.java`, set a Gmail address and an [app password](https://support.google.com/accounts/answer/185833). They're used to send verification codes.

### 5. Run

Open the project in NetBeans, then **Clean and Build** and **Run** it on GlassFish.

### 6. Product images

Add images to `web/product-images/<productId>/` as `Front View.png`, `Back View.png` and `Folded View.png`, or upload them from the admin panel.

---

## API reference

All endpoints return JSON shaped like `{ "status": true|false, "message": "...", ... }`.

| Endpoint | Method | Description |
|---|---|---|
| `SignUp` · `SignIn` · `SignOut` | POST | Customer authentication |
| `verifyAccount` | POST | Check the 6-digit email code |
| `MyAccount` | GET | Profile details |
| `LoadNewArrivals` | GET | Newest products |
| `LoadData` · `loadProductData` | GET | Lookup lists for filters and the admin form |
| `SearchProducts` | POST | Filter by category, brand, model, colour, size, condition and price range |
| `LoadSingleProduct?id=` | GET | One product plus similar pieces |
| `AddToCart` · `UpdateCartQty` · `RemoveFromCart` · `LoadCartItems` · `CheckSessionCart` | GET | Cart (session cart for guests, database cart for members) |
| `AdminSignin` | POST | Staff authentication |
| `SaveProduct` | POST | Create a product with up to three images (multipart) |

---

## Roadmap

- [x] Shop with filters and search
- [x] Product gallery and similar pieces
- [x] Guest cart that moves to the account on sign-in
- [x] Email verification with code expiry
- [x] PBKDF2 password hashing
- [x] Admin product entry with image upload
- [x] Dark theme and responsive layout
- [ ] Checkout and payment gateway
- [ ] Wishlist
- [ ] Order history
- [ ] Editing and deleting products in the admin panel

---

## Author

**Amaan Naleem**
Software Engineering undergraduate, Birmingham City University (via Java Institute)

[![GitHub](https://img.shields.io/badge/GitHub-Amaan--Naleem-181717?logo=github)](https://github.com/Amaan-Naleem)

<div align="center">
<sub>Academic project. The products shown are sample data.</sub>
</div>

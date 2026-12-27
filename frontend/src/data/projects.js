export const projects = [
	// ── Featured (displayed on the home page) ─────────────────────────────
	{
		id: 1,
		slug: "vibelane",
		title: "VibeLane",
		featured: true,
		status: "Featured",
		date: "Dec 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "A high-fashion brutalist e-commerce platform bridging luxury editorial aesthetics with enterprise web architecture.",
		atAGlance: [
			{ value: "React 19", label: "Editorial Client" },
			{ value: "Redis", label: "Sub-ms Catalog Cache" },
			{ value: "RBAC", label: "Admin Management Suite" },
			{ value: "Resend", label: "HTTPS OTP Delivery" },
		],
		overview: [
			"VibeLane is a production-ready full-stack e-commerce platform that reimagines online fashion retail through Swiss typography and brutalist editorial design. It pairs asymmetric lookbook grids and masked kinetic letter reveals with a layered Node.js and Express backend.",
			"A Redis caching tier (ioredis) shields a relational Supabase PostgreSQL database with Row Level Security (RLS) and B-tree indexes, automatically busting caches whenever administrators update products or order states. When Redis or remote database credentials are unavailable, the server degrades gracefully without crashing.",
			"The customer journey covers deep-linkable product pages (/products/:slug), global reactive bag state, multi-method checkout, and an authenticated portal for live order tracking across Processing, Confirmed, Shipped, Delivered, and Cancelled states.",
		],
		problem: [
			"Conventional e-commerce templates rely on repetitive, generic product grids and sluggish database-heavy catalogs. Cloud-hosted SMTP email verification also frequently fails on platforms like Render due to blocked outbound ports.",
			"VibeLane solves both by crafting a distinctive Swiss-editorial storefront backed by Redis caching, strict JWT role-based access control, and HTTPS-based transactional OTP delivery via the Resend REST API.",
		],
		highlights: [
			{
				title: "Editorial Brutalist UX",
				desc: "Viewport-scaling kinetic typography, staggered letter reveals, and dual-angle lookbook hover crossfades powered by Framer Motion and Lenis smooth scrolling.",
			},
			{
				title: "Complete Commerce Pipeline",
				desc: "Deep-linkable product pages, reactive context-driven shopping bag, streamlined checkout, and real-time customer order status tracking.",
			},
			{
				title: "Role-Based Admin Suite",
				desc: "Live gross revenue metrics, order state filtering, in-place status updates, line-item breakdowns, and protected /admin routes validated by JWT claims.",
			},
			{
				title: "Supabase PostgreSQL + RLS",
				desc: "Normalized relational schema for products, users, orders, and OTP verifications with B-tree indexing and Row Level Security policies.",
			},
			{
				title: "Redis Caching Layer",
				desc: "Configurable TTL caching for catalogs, filtered categories, and slugs with automatic cache invalidation on writes and lazy non-blocking reconnect.",
			},
			{
				title: "Cloud-Resilient Auth & Security",
				desc: "12-round bcrypt hashing, 5-minute 6-digit OTPs over Resend HTTPS API (Port 443), route-specific rate limiters, and dynamic CORS handling.",
			},
		],
		architecture: [
			"React 19 + Vite Client",
			"Express REST API (Rate Limit + JWT RBAC)",
			"Redis Cache (ioredis)",
			"Supabase PostgreSQL (RLS)",
			"Resend HTTPS OTP API",
		],
		mermaid: `sequenceDiagram
    autonumber
    actor User as Client Browser
    participant API as Express Router
    participant Cache as Redis In-Memory
    participant DB as Supabase PostgreSQL

    User->>API: GET /api/v1/products?category=Apparel
    API->>Cache: GET products:query:category=apparel
    alt Cache Hit
        Cache-->>API: Return Cached Catalog JSON
        API-->>User: 200 OK (Served from Redis)
    else Cache Miss
        Cache-->>API: null
        API->>DB: SELECT * FROM products WHERE category ILIKE 'Apparel'
        DB-->>API: Return SQL Rowset
        API->>Cache: SETEX products:query:category=apparel
        API-->>User: 200 OK (Served from DB)
    end`,
		challenges:
			"Achieving silky smooth 60+ FPS scrolling alongside heavy editorial media and masked typography animations, while ensuring OTP emails deliver reliably inside zero-SMTP-port cloud environments.",
		image: "/projects/vibelane.png",
		tags: [
			"React 19",
			"Vite 8",
			"Tailwind CSS v4",
			"Framer Motion",
			"Lenis",
			"Node.js",
			"Express",
			"Supabase",
			"PostgreSQL",
			"Redis",
			"Resend",
		],
		github: "https://github.com/devxbhabani/VibeLane",
		live: "https://vibelanewear.vercel.app/",
	},
	{
		id: 2,
		slug: "restaurant-pos-system",
		title: "Restaurant POS System",
		featured: true,
		status: "Featured",
		date: "Dec 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "A real-time, full-stack Restaurant POS and cryptographically signed QR-code ordering system with live Kitchen Display.",
		atAGlance: [
			{ value: "Socket.io", label: "Real-Time Order Sync" },
			{ value: "Signed QR", label: "Tamper-Proof Tables" },
			{ value: "3 Roles", label: "Admin, Kitchen, Cashier" },
			{ value: "KDS", label: "Live Kitchen Display" },
		],
		overview: [
			"Aetheria is a full-stack, real-time Point of Sale and QR-code menu ordering system designed for modern restaurants. Customers scan table-specific cryptographically signed QR codes to browse dishes, place orders, request bills, and watch order statuses update live.",
			"Kitchen staff receive and manage incoming tickets instantaneously through a dedicated Kitchen Display System (KDS), while cashiers monitor table states (VACANT, OCCUPIED, BILLING, DIRTY) and handle dynamic checkout and invoice printing.",
			"Administrators manage menu items with Cloudinary image uploads, generate signed QR codes for new tables, and onboard or manage staff accounts behind JWT-protected role guards.",
		],
		problem: [
			"Manual pen-and-paper ordering and polling-based web menus create delays between diners, kitchen staff, and billing desks, while plain table-ID QR URLs can be tampered with to spoof orders at other tables.",
			"Aetheria unifies ordering, cooking, and billing over bidirectional WebSockets and signs every table QR URL cryptographically to keep tableside ordering fast and secure.",
		],
		highlights: [
			{
				title: "Cryptographically Signed QR Ordering",
				desc: "Every table QR URL is signed via Node's crypto module to prevent table-ID tampering or unauthorized remote orders.",
			},
			{
				title: "Real-Time Sync with Socket.io",
				desc: "Order placements, KDS status changes, and bill requests propagate immediately across customer phones, kitchen screens, and cashier desks.",
			},
			{
				title: "Kitchen Display System (KDS)",
				desc: "Dedicated chef board for viewing, accepting, preparing, and serving incoming tickets in chronological order.",
			},
			{
				title: "Cashier Billing & Table Map",
				desc: "Live table status tracking (VACANT, OCCUPIED, BILLING, DIRTY), payment method selection, checkout, and printable invoices.",
			},
			{
				title: "Admin Menu & QR Panel",
				desc: "Full menu CRUD with Multer + Cloudinary image uploads, one-click table QR generation, and staff registry management.",
			},
			{
				title: "Role-Based Route Protection",
				desc: "Strict JWT middleware separating ADMIN, KITCHEN, CASHIER, and CUSTOMER session permissions across API routes and frontend views.",
			},
		],
		architecture: [
			"Customer QR / Staff React Client",
			"Protected JWT & Crypto QR Middleware",
			"Node.js + Express + Socket.io Server",
			"MongoDB (Mongoose) + Cloudinary",
		],
		mermaid: `flowchart LR
    subgraph Clients["Client Interfaces (Browser / Mobile)"]
        C1["Customer Mobile\\n(/table/:tableId?sig=...)"]
        C2["Kitchen Display (KDS)\\n(/kitchen)"]
        C3["Cashier Terminal\\n(/cashier)"]
        C4["Admin Portal\\n(/admin/*)"]
    end

    subgraph Frontend["Frontend SPA (Vite + React 19)"]
        Router["React Router\\n(ProtectedRoute / GuestRoute)"]
        Context["POSState Context\\n(REST Fetch + Socket.io Client)"]
        Router --> Context
    end

    subgraph Backend["Backend Server (Node.js + Express 5)"]
        API["Express REST Routes\\n(/api/auth, /tables, /menu, /orders, /bills)"]
        Auth["Auth & Crypto\\n(JWT, bcryptjs, HMAC-SHA256)"]
        Socket["Socket.io Server\\n(Rooms: kitchen, cashier, table:id)"]
        Upload["Multer + Cloudinary Storage"]
        API --> Auth
        API --> Socket
        API --> Upload
    end

    subgraph External["Persistence & External Services"]
        Mongo[("MongoDB\\n(Mongoose 9)")]
        Cloud["Cloudinary CDN\\n(Dish Images)"]
    end

    Clients --> Router
    Context <-->|"HTTP / JSON + Bearer JWT"| API
    Context <-->|"WebSockets"| Socket
    API <-->|"Mongoose ODM"| Mongo
    Upload -->|"Image Upload"| Cloud`,
		challenges:
			"Eliminating latency between a customer placing an order and the KDS displaying it while preventing table-ID spoofing on public QR menu routes.",
		image: "/projects/pos.png",
		tags: [
			"React",
			"Vite",
			"Tailwind CSS",
			"Node.js",
			"Express",
			"Socket.io",
			"MongoDB",
			"Cloudinary",
			"JWT",
		],
		github: "https://github.com/devxbhabani/Restaurant-POS-System",
		live: "#",
	},
	{
		id: 3,
		slug: "movieland",
		title: "movieLand",
		featured: true,
		status: "Featured",
		date: "Dec 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "A MERN stack movie and web series platform for exploring titles, episode breakdowns, character profiles, and watchlists.",
		atAGlance: [
			{ value: "MERN", label: "Full-Stack Architecture" },
			{ value: "Auth", label: "Personal Watchlists" },
			{ value: "Episodes", label: "Season Breakdowns" },
			{ value: "REST API", label: "Dynamic Content Feed" },
		],
		overview: [
			"MovieLand is a responsive MERN stack web application built for cinephiles to discover movies and web series, dive into episode-by-episode breakdowns, and explore character profiles in one clean interface.",
			"Powered by React and Vite on the frontend and Node.js, Express, and MongoDB on the backend, it includes JWT-authenticated user accounts and personal watchlist routes alongside fast REST-driven browsing.",
		],
		problem: [
			"Finding detailed show information, season/episode breakdowns, and character profiles often means jumping across cluttered ad-heavy databases.",
			"MovieLand brings discovery, structured show metadata, and personal watchlists together into a lightweight, responsive experience.",
		],
		highlights: [
			{
				title: "Movies & Web Series Catalog",
				desc: "Browse regional and international titles across dedicated categories with clean, mobile-friendly card layouts.",
			},
			{
				title: "Episode-Level Breakdowns",
				desc: "Explore structured season and episode details on dedicated detail views without leaving the platform.",
			},
			{
				title: "Character Profile Views",
				desc: "Inspect cast and character metadata cleanly integrated alongside show summaries.",
			},
			{
				title: "Auth & Personal Watchlists",
				desc: "Protected Express + Mongoose watchlist routes backed by bcryptjs password hashing and JWT sessions.",
			},
		],
		architecture: [
			"React + Vite + React Router",
			"Express.js REST API + Auth Middleware",
			"MongoDB + Mongoose (Users & Watchlists)",
		],
		mermaid: `flowchart TB
    User["User Browser"]

    subgraph Hosting_FE["Frontend Hosting (Vercel)"]
        subgraph FE["React 19 + Vite SPA (movieLand-frontend)"]
            Router["React Router DOM (App.jsx)"]
            Pages["Feature Pages & Components<br/>(Home, Global Movies/TV, Indian Cinema,<br/>Genres, Details, Person, Watchlist, Auth)"]
            Shell["Shared Shell<br/>(Navbar, Footer, ScrollToTop,<br/>SessionExpiredModal, Lenis)"]
            Context["MovieState Context API<br/>(movieContext.js / MovieState.jsx)"]
            Storage[("localStorage<br/>(JWT Token)")]
        end
    end

    subgraph External["External Services"]
        TMDB["TMDB API v3<br/>(Movies, TV, Seasons, Episodes,<br/>Credits, Genres, Videos, Providers)"]
        YT["YouTube Embed<br/>(Trailers & Teasers)"]
        Analytics["Vercel Analytics"]
    end

    subgraph Hosting_BE["Backend Hosting (Render)"]
        subgraph BE["Express 5 REST API (backend/server.js)"]
            CORS["CORS & JSON Middleware"]
            AuthMW["JWT Auth Middleware<br/>(middleware/auth.js)"]
            AuthRoute["/api/auth<br/>(signup, login, getuser)"]
            WatchlistRoute["/api/watchlist<br/>(GET, POST /add, DELETE /:movieId)"]
            WatchedRoute["/api/watched<br/>(GET, POST /add, DELETE /:movieId)"]
            Model["Mongoose User Model<br/>(name, email, password,<br/>watchlist, watched)"]
        end
    end

    DB[("MongoDB<br/>(via Mongoose / db.js)")]

    User --> Router
    Router --> Pages
    Router --> Shell
    Pages --> Context
    Shell --> Context
    Pages -->|"Embed key"| YT
    FE -.->|"Telemetry"| Analytics

    Context <-->|"Read / Write JWT"| Storage
    Context -->|"GET + Bearer VITE_TMDB_BEARER"| TMDB
    Context -->|"REST + Bearer JWT (VITE_API_URL)"| CORS
    Pages -->|"Login / Signup / Get User"| CORS

    CORS --> AuthRoute
    CORS --> AuthMW
    AuthRoute -->|"GET /getuser"| AuthMW
    AuthMW --> WatchlistRoute
    AuthMW --> WatchedRoute

    AuthRoute --> Model
    WatchlistRoute --> Model
    WatchedRoute --> Model
    Model <-->|"MONGO_URI"| DB`,
		challenges:
			"Structuring external and database movie metadata so catalog browsing and episode detail pages stay fast and responsive across mobile and desktop screens.",
		image: "/projects/movieland.png",
		tags: [
			"React",
			"Vite",
			"Node.js",
			"Express",
			"MongoDB",
			"Mongoose",
			"JWT",
			"REST API",
		],
		github: "https://github.com/devxbhabani/movieLand",
		live: "https://movieland-weld-iota.vercel.app",
	},
	{
		id: 4,
		slug: "makelyft",
		title: "MakeLyft",
		featured: true,
		status: "Featured",
		date: "Sep 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "An enterprise carpooling platform connecting verified colleagues with spatial route matching, live GPS, WebRTC calling, and local AI.",
		atAGlance: [
			{ value: "3 km", label: "Corridor Match Radius" },
			{ value: "4-Digit", label: "OTP Boarding Handshake" },
			{ value: "WebRTC", label: "Peer Audio Calling" },
			{ value: "Ollama", label: "Local gemma2:2b AI" },
		],
		overview: [
			"MakeLyft is an enterprise-grade corporate carpooling platform built to solve daily intra-organization commuting friction. Unlike public ride-hailing apps, it connects verified colleagues traveling along intersecting routes within registered organizations.",
			"Spatial discovery combines a 10 km Haversine proximity filter with an 'On My Route' corridor matcher (3 km tolerance) rendered over Leaflet and OpenStreetMap. Bookings use real-time Socket.io requests, a 4-digit OTP boarding handshake, live GPS room updates, encrypted in-ride chat, and peer-to-peer WebRTC voice calling.",
			"An internal cashless wallet settles fares automatically based on organization fuel-cost policies (org_settings), while an on-premise Ollama AI travel assistant (gemma2:2b) helps plan routes without relying on cloud APIs.",
		],
		problem: [
			"Employees commuting along identical routes to the same campus face high fuel costs, congestion, and carbon impact because they lack a trusted, organization-verified way to coordinate shared rides and split expenses.",
			"MakeLyft introduces zero-trust corporate verification, automated corridor matching, live safety telemetry, and policy-driven wallet settlement in one cohesive platform.",
		],
		highlights: [
			{
				title: "Corporate Verification & RBAC",
				desc: "Onboarding gated by corporate email OTP verification, employee ID, and org affiliation across Employees, Drivers, and Admins.",
			},
			{
				title: "Spatial Proximity & Route Matching",
				desc: "Haversine 10 km radial discovery plus 3 km 'On My Route' corridor interception visualized with Leaflet polylines.",
			},
			{
				title: "Secure OTP Boarding Handshake",
				desc: "Real-time Socket.io booking approvals paired with a 4-digit boarding OTP required before trip start.",
			},
			{
				title: "Live GPS Telemetry Rooms",
				desc: "Driver and passenger coordinates sync continuously through scoped Socket.io rooms (ride_{id}).",
			},
			{
				title: "Wallet & Fuel-Policy Settlement",
				desc: "Automated cashless fare transfers governed by administrator-configured per-kilometer fuel coefficients.",
			},
			{
				title: "Chat, WebRTC Calling & Local AI",
				desc: "Sanitized in-ride chat, number-private WebRTC voice calls, and an on-premise Ollama gemma2:2b travel assistant.",
			},
		],
		architecture: [
			"React 19 + Vite + Leaflet Client",
			"Express 5 API + Socket.io / WebRTC",
			"PostgreSQL (JSONB Geodata)",
			"Ollama (gemma2:2b) + Nodemailer OTP",
		],
		mermaid: `sequenceDiagram
    autonumber
    actor Passenger
    participant App as MakeLyft Client
    participant Server as Express & Socket.io
    actor Driver

    Driver->>App: Publish Ride (Origin, Destination, Time, Fare, Seats)
    App->>Server: POST /publish-ride
    Passenger->>App: Open Browse Carpools (10km GPS radius)
    App->>Server: GET /rides/browse?lat=...&lng=...&radius=10
    Passenger->>App: Select Ride & Request Booking
    App->>Server: POST /book-ride (Socket notify driver)
    Server-->>Driver: Incoming Booking Notification
    Driver->>App: Accept Booking
    Server-->>Passenger: Booking Confirmed + 4-digit OTP
    Driver->>Passenger: Arrive at Pickup Location
    Passenger->>Driver: Provide Boarding OTP
    Driver->>App: Enter OTP verification
    Server-->>Driver: OTP Validated -> Trip In Progress
    Server->>App: Start Live GPS Room Tracking
    Driver->>App: Complete Trip
    Server->>Server: Deduct Fare -> Credit Driver Wallet
    Passenger->>App: Rate Driver & Submit Feedback`,
		challenges:
			"Building accurate geospatial corridor matching and coordinating real-time Socket.io location rooms alongside WebRTC peer-to-peer audio signaling with strict input sanitization.",
		image: "/projects/makelyft.png",
		tags: [
			"React 19",
			"Tailwind CSS v4",
			"Leaflet",
			"Node.js",
			"Express 5",
			"PostgreSQL",
			"Socket.io",
			"WebRTC",
			"Ollama",
		],
		github: "https://github.com/devxbhabani/makelyft",
		live: "#",
	},
	{
		id: 5,
		slug: "ayuscan-ecg",
		title: "AyuScan: ECG 1D-CNN Model",
		featured: true,
		status: "Featured",
		date: "Aug 2026",
		year: "2026",
		category: "AI / ML",
		repoPrivate: true,
		desc: "Real-time ECG deep learning model integrated with embedded hardware to analyze continuous cardiac graphs and trigger instant anomaly warnings.",
		atAGlance: [
			{ value: "1D-CNN", label: "Time-Series Model" },
			{ value: "Real-Time", label: "Continuous Stream" },
			{ value: "DSP", label: "Butterworth Filtering" },
			{ value: "Alerts", label: "Instant Warning Triggers" },
		],
		overview: [
			"AyuScan's core AI component interfaces directly with custom embedded hardware. As the physical device captures a patient's continuous electrocardiogram (ECG) graph, it streams raw time-series data to this 1D-CNN model for live inference.",
			"The model evaluates the incoming cardiac waveform on the fly to flag anomalies such as Arrhythmia or AFib. Whenever a critical pattern is detected, it immediately dispatches a warning trigger back to the monitoring dashboard for rapid medical intervention.",
		],
		problem: [
			"Manual review of continuous ECG traces makes it easy to miss transient cardiac anomalies, and raw sensor data from wearable hardware is heavily corrupted by muscle movement and baseline wander.",
			"Combining a low-latency digital signal processing pipeline with a lightweight 1D-CNN enables automated, continuous early-warning monitoring directly alongside embedded hardware.",
		],
		highlights: [
			{
				title: "Continuous Graph Inference",
				desc: "Streams live ECG waveform windows directly from hardware into the 1D-CNN pipeline for real-time classification.",
			},
			{
				title: "Instant Anomaly Triggers",
				desc: "Fires immediate warning signals back to the dashboard when Arrhythmia or AFib signatures appear.",
			},
			{
				title: "Signal Denoising Pipeline",
				desc: "Butterworth bandpass filtering isolates clean QRS complexes from muscle noise and baseline wander.",
			},
			{
				title: "Edge-Ready Lightweight Weights",
				desc: "Compact TensorFlow/Keras 1D convolutional architecture optimized for low-latency streaming environments.",
			},
		],
		architecture: [
			"Embedded ECG Sensor Hardware",
			"Butterworth Bandpass DSP Pipeline",
			"TensorFlow / Keras 1D-CNN Model",
			"Dashboard Warning Trigger",
		],
		challenges:
			"Filtering muscle-movement noise and baseline wander from a live continuous ECG stream without introducing inference latency.",
		image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000",
		tags: ["Python", "TensorFlow", "Keras", "1D-CNN", "Signal Processing"],
		github: "https://github.com/devxbhabani/AyuScan",
		live: "#",
	},
	{
		id: 6,
		slug: "ayuscan-spo2",
		title: "AyuScan: SpO2 Embedded Integration",
		featured: true,
		status: "Featured",
		date: "Aug 2026",
		year: "2026",
		category: "AI / ML",
		repoPrivate: true,
		desc: "Integration of an SpO2 GRU trend analysis model with an ESP32 embedded system for continuous pulse oximetry monitoring.",
		atAGlance: [
			{ value: "ESP32", label: "C++ I2C Firmware" },
			{ value: "100 Hz+", label: "WebSocket PPG Stream" },
			{ value: "GRU", label: "SpO2 Trend Prediction" },
			{ value: "RPi 5", label: "GPIO Hardware Alerts" },
		],
		overview: [
			"This project serves as the hardware bridge for the AyuScan ecosystem. Low-level C++ firmware running on an ESP32 microcontroller interfaces directly with photoplethysmography (PPG) sensors over I2C.",
			"Raw red and infrared optical readings stream continuously over WebSockets to a Python backend, where a Gated Recurrent Unit (GRU) model analyzes temporal trends to predict SpO2 drops and trigger hardware GPIO alerts via Raspberry Pi 5.",
		],
		problem: [
			"Standard HTTP polling struggles to sustain high-frequency (100Hz+) biometric sensor streams over Wi-Fi without dropped packets or memory overflows on resource-constrained microcontrollers.",
			"Switching to raw WebSockets backed by a circular buffer on the ESP32 delivers reliable, ultra-low-latency streaming for real-time trend forecasting.",
		],
		highlights: [
			{
				title: "Custom ESP32 C++ Firmware",
				desc: "Direct I2C communication with optical PPG sensors capturing raw red and infrared light signals.",
			},
			{
				title: "Low-Latency WebSocket Bridge",
				desc: "Streams continuous 100Hz+ telemetry to the Python backend over persistent WebSocket port 8080.",
			},
			{
				title: "GRU Trend Forecasting",
				desc: "Sequential neural network tracks oxygen saturation trajectories instead of reacting only to static thresholds.",
			},
			{
				title: "Automated GPIO Alerts",
				desc: "Coordinates instant physical warning triggers through Raspberry Pi 5 when abnormal trends emerge.",
			},
		],
		architecture: [
			"PPG Sensor (Red/IR via I2C)",
			"ESP32 C++ Firmware + Circular Buffer",
			"WebSocket Stream (Port 8080)",
			"Python GRU Model + RPi 5 GPIO Alerts",
		],
		challenges:
			"Maintaining a stable 100Hz+ wireless sensor stream without packet loss or microcontroller overflow during network spikes, solved via raw WebSockets and an ESP32 circular buffer.",
		image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2000",
		tags: ["C++", "Python", "ESP32", "WebSockets", "GRU", "Hardware"],
		github: "https://github.com/devxbhabani/AyuScan",
		live: "#",
	},

	// ── Additional Projects (listed on /projects) ─────────────────────────
	{
		id: 7,
		slug: "sceneq",
		title: "SceneQ",
		featured: false,
		status: "Completed",
		date: "Dec 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "Your all-in-one entertainment companion to discover, book, and experience movies, concerts, comedy shows, and live events.",
		atAGlance: [
			{ value: "Live", label: "Deployed on Vercel" },
			{ value: "5+", label: "Event Categories" },
			{ value: "Instant", label: "Show & Seat Discovery" },
			{ value: "Responsive", label: "Mobile-First UI" },
		],
		overview: [
			"SceneQ is an all-in-one entertainment discovery and booking platform built to help users find movies, concerts, comedy shows, nightlife, and live events in their city without waiting in line.",
			"The interface centers on fast city-based browsing, instant search across venues and events, category filter pills, and smooth ticket booking flows deployed on Vercel.",
		],
		problem: [
			"Event discovery across movies, concerts, and local comedy shows is often cluttered and slow, forcing users through clunky checkout steps.",
			"SceneQ unifies discovery and booking in a clean, fast interface built for quick browsing and effortless ticketing.",
		],
		highlights: [
			{
				title: "Multi-Category Discovery",
				desc: "Browse movies, concerts, comedy, theatre, nightlife, and sports from a single unified hub.",
			},
			{
				title: "City & Filter Controls",
				desc: "Quick city switching, live search, and instant filter pills (Today, This Weekend, Under ₹500, Selling Fast).",
			},
			{
				title: "Streamlined Booking Flow",
				desc: "Direct hero spotlight actions for grabbing tickets or jumping straight to showtimes and seats.",
			},
			{
				title: "Modern Deployed Experience",
				desc: "Fast, responsive JavaScript frontend hosted live on Vercel.",
			},
		],
		architecture: [
			"SceneQ Web Client (JavaScript)",
			"City & Category Filter Engine",
			"Hosted on Vercel",
		],
		challenges:
			"Organizing diverse event types, venues, and filter options into a single uncluttered browsing experience.",
		image: "/projects/sceneq.png",
		tags: ["JavaScript", "React", "Full-Stack", "Vercel"],
		github: "https://github.com/devxbhabani/SceneQ",
		live: "https://sceneq-flame.vercel.app",
	},
	{
		id: 8,
		slug: "spendly",
		title: "Spendly",
		featured: false,
		status: "Completed",
		date: "Nov 2026",
		year: "2026",
		category: "Full-Stack",
		repoPrivate: false,
		desc: "Zero-effort automated expense tracking for Indian digital payments across PhonePe, Google Pay, Paytm, and bank UPI alerts.",
		atAGlance: [
			{ value: "Android", label: "Capacitor 6 APK" },
			{ value: "10-Min", label: "Smart Deduplication" },
			{ value: "Atlas", label: "Live Aggregation Charts" },
			{ value: "Auto", label: "SMS + Push Ingestion" },
		],
		overview: [
			"Spendly eliminates manual expense logging for Indian digital payments. Whenever you pay via PhonePe, Google Pay, Paytm, or NetBanking, its native Android services intercept incoming bank SMS messages and payment notifications automatically—even when the app is closed.",
			"A heuristic parser extracts amounts, debit/credit types, merchants, and balances, while a 10-minute cross-source deduplication window and cryptographic hashing prevent double-counting when both app notifications and bank SMS alerts arrive.",
			"Everything syncs live to MongoDB Atlas, powering real database aggregation analytics across monthly cashflow charts, category donuts, and daily spending calendar heatmaps on both web and the standalone Capacitor 6 Android APK.",
		],
		problem: [
			"Traditional expense trackers demand tedious manual entry after every coffee, ride, or UPI payment, and Indian users receive duplicate alerts from both payment apps and bank SMS gateways.",
			"Spendly automates ingestion, spam filtering, deduplication, and categorization so your spending dashboard stays accurate with zero manual typing.",
		],
		highlights: [
			{
				title: "Native Android Interception",
				desc: "Custom Java SmsReceiver and PaymentNotificationListener capture SBI, HDFC, ICICI, UCO, PhonePe, GPay, and Paytm alerts in the background.",
			},
			{
				title: "Cross-Source Deduplication",
				desc: "10-minute matching window and cryptographic payload hashing stop app notifications and bank SMS alerts from counting twice.",
			},
			{
				title: "Income & Spam Classification",
				desc: "Separates incoming P2P transfers as Income while rejecting cashback promos, coupon ads, and recharge spam.",
			},
			{
				title: "Live MongoDB Atlas Analytics",
				desc: "Aggregation pipelines drive KPI cards, scrollable monthly cashflow bars, category donut charts, and calendar spend heatmaps.",
			},
			{
				title: "Historical Inbox Sync",
				desc: "One-tap native SMS inbox import populates past expenditure timelines automatically.",
			},
			{
				title: "Cross-Platform Web + APK",
				desc: "Hybrid React 19 + Tailwind CSS + Vite client packaged into a ready-to-install Capacitor 6 Android APK (~4 MB).",
			},
		],
		architecture: [
			"Android Listeners (SMS + Notifications) / Web UI",
			"Express 5 REST API (Render)",
			"Regex Parser + 10-Min Deduplicator",
			"MongoDB Atlas Aggregations",
		],
		mermaid: `flowchart TD
    subgraph TriggerSources["Payment & Alert Sources"]
        S1["PhonePe / GPay / Paytm Push Notifications"]
        S2["Bank SMS (UCO, SBI, HDFC, ICICI, Axis)"]
        S3["Device SMS Inbox (Historical Sync)"]
        S4["Manual Entry / Quick SMS Paste"]
    end

    subgraph NativeAndroid["Android Native Layer (Java)"]
        NL["PaymentNotificationListener<br/>(NotificationListenerService)"]
        SR["SmsReceiver<br/>(BroadcastReceiver)"]
        CP["Capacitor SMS Plugin<br/>(ContentResolver Query)"]
    end

    subgraph ClientUI["Frontend Client (React 19 + Tailwind)"]
        PA["Client-side Parser (parser.js)"]
        MOD["SmsSyncModal"]
        DASH["Dashboard & MetricCards"]
        CHARTS["SpendingChart / CategoryDonut / Calendar"]
    end

    subgraph CloudBackend["Node.js / Express Backend (Render)"]
        ROUTER["Express Router (/api)"]
        SPAM["isPromotionalMessage() Filter"]
        NORM["normalizeType() Classifier"]
        EXACT["Exact SMS Hash Deduplication"]
        CROSS["Cross-Source Window (10-15 min)"]
        ANALYTICS["Analytics Engine"]
    end

    subgraph Database["MongoDB Atlas"]
        MDB[("Transaction Collection")]
    end

    S1 -->|Notification Event| NL
    S2 -->|SMS_RECEIVED| SR
    S3 -->|Read Messages| CP
    S4 -->|Form Input| PA

    NL -->|REST POST| ROUTER
    SR -->|REST POST| ROUTER
    CP -->|Batch Import| MOD
    MOD -->|POST /transactions/batch| ROUTER
    PA -->|Single Import| ROUTER

    ROUTER --> SPAM
    SPAM -->|Valid| NORM
    SPAM -->|Promo / Spam| DISCARD["Discard Record"]
    NORM --> EXACT
    EXACT -->|New| CROSS
    EXACT -->|Duplicate| RET["Return Existing"]
    CROSS -->|Unique| MDB
    CROSS -->|Within Window| MERGE["Enrich Existing"]

    MDB -->|Aggregate Query| ANALYTICS
    ANALYTICS -->|JSON| DASH
    ANALYTICS -->|JSON| CHARTS`,
		challenges:
			"Parsing inconsistent SMS and notification formats across Indian banks while accurately deduplicating overlapping alerts from multiple sources.",
		image: "/projects/spendly.png",
		tags: [
			"React 19",
			"Vite 8",
			"Tailwind CSS",
			"Capacitor 6",
			"Android Java",
			"Node.js",
			"Express 5",
			"MongoDB Atlas",
		],
		github: "https://github.com/devxbhabani/Spendly",
		// live: "https://spendly-woad.vercel.app",
	},
	{
		id: 9,
		slug: "waterbody-waste-detection",
		title: "Waterbody Waste Detection",
		featured: false,
		status: "Completed",
		date: "Dec 2026",
		year: "2026",
		category: "AI / ML",
		repoPrivate: false,
		desc: "End-to-end computer vision & MLOps pipeline detecting floating garbage on waterbodies using TUD-GV, YOLO11n, and ONNX edge export.",
		atAGlance: [
			{ value: "1,501", label: "TUD-GV Images" },
			{ value: "8,181", label: "Annotated Objects" },
			{ value: "0.7993", label: "Test mAP@50 (Ep-4)" },
			{ value: "INT8", label: "ONNX Edge Export" },
		],
		overview: [
			"An end-to-end, reproducible computer vision and MLOps pipeline for detecting floating litter across rivers, lakes, ponds, and canals using the TUD-GV Floating Litter Detection Dataset (1,501 RGB images, 8,181 bounding boxes) and YOLO11n.",
			"Splitting is strictly sequence-grouped across all 30 video sequence prefixes (70/20/10 train/val/test) to prevent data leakage. Models export cleanly to stripped .pt, ONNX FP32/FP16, and INT8 quantized formats benchmarked for Raspberry Pi 5 and ESP32-CAM edge deployments.",
			"Includes two live monitoring web dashboards with zero extra web frameworks: a compact MJPEG live detection view and a full Fleet & AI Control Center with GPS hotspot maps, battery/health telemetry, FPS charts, and boat mission controls.",
		],
		problem: [
			"Manual monitoring of floating plastic and waste across urban waterbodies is slow and unscalable, and naive random splits across video frames cause severe data leakage during model evaluation.",
			"This pipeline enforces sequence-disjoint splits, waterbody-realistic photometric augmentations, and quantized ONNX exports ready for low-power edge hardware.",
		],
		highlights: [
			{
				title: "Verified TUD-GV Pipeline",
				desc: "MD5-verified Zenodo ingestion, SHA256/dHash duplicate checks, annotation validation, and leak-free 70/20/10 sequence-disjoint splitting.",
			},
			{
				title: "Hardware-Aware YOLO11 Training",
				desc: "Auto-detects CUDA vs CPU, configures safe batch/worker sizes, applies photometric water augmentations, and early stopping.",
			},
			{
				title: "Measured Benchmark Metrics",
				desc: "Epoch-4 checkpoint reached Val mAP@50 = 0.9066 and held-out Test mAP@50 = 0.7993 (Precision 0.9014, F1 0.8143) with scale-stratified error analysis.",
			},
			{
				title: "Edge Export & Quantization",
				desc: "Exports stripped .pt, ONNX FP32/FP16, and INT8 quantized weights with FPS/mAP benchmarking for Raspberry Pi 5.",
			},
			{
				title: "Live MJPEG Dashboard",
				desc: "Browser monitoring UI with live bounding boxes, confidence/IoU sliders, runtime model switching, and one-click snapshots.",
			},
			{
				title: "Fleet & AI Control Center",
				desc: "Multi-view dashboard featuring ESP32-CAM IP probing, real-time litter/FPS charts, GPS hotspot map, D-pad boat control, and telemetry API.",
			},
		],
		architecture: [
			"Zenodo TUD-GV Dataset (Sequence-Grouped 70/20/10)",
			"YOLO11n / YOLO11s Training + Augmentation",
			"ONNX FP32/FP16 & INT8 Export",
			"Raspberry Pi 5 / ESP32-CAM + Live Dashboards",
		],
		mermaid: `flowchart TB
    subgraph DataPipe["Offline Training & Edge Optimization Pipeline"]
        Z["Zenodo TUD-GV Dataset (1,501 Images / 8,181 Boxes)"] --> DL["download_dataset.py (MD5 Verify & Extract)"]
        DL --> IN["inspect_dataset.py (Format, Boxes & Duplicate Audit)"]
        IN --> PP["convert_annotations.py + preprocess.py (Cleaned Dataset)"]
        PP --> SP["split_dataset.py (Sequence-Disjoint 70/20/10 + data.yaml)"]
        SP --> TR["train.py (YOLO11n + Waterbody Augmentations)"]
        TR --> EV["evaluate.py (Test mAP, Confusion Matrix & Scale Errors)"]
        TR --> EX["export_model.py (best.pt -> best.onnx / best_int8.onnx)"]
    end

    subgraph Sources["Live Video & Telemetry Sources"]
        ESP["ESP32-CAM IP (:81/stream, /stream, /capture)"]
        CAM["USB Webcam / Pi 5 CSI Camera (libcamerify)"]
        VID["Demo Test Images / Video File"]
        GPS["GPS Sources (gpsd, NMEA Serial, Browser GPS, IP Fallback)"]
        SYS["Host Telemetry (CPU, RAM, Pi 5 Temp via psutil)"]
    end

    subgraph Runtime["Real-Time Inference & Control Server (inference/dashboard2.py)"]
        ENG["TelemetryFeedController (YOLO11 best.onnx / best.pt)"]
        HTTP["ThreadingHTTPServer (:8051)"]
        ENG --> HTTP
    end

    subgraph UI["AquaWatch Dashboard 2 UI (White & Green Theme)"]
        FEED["Live AI Feed (/video_feed & /frame.jpg)"]
        MAP["Interactive Leaflet Map (Satellite / Street + Hotspots)"]
        CTRL["Boat & Mission Controls (/api/control -> Optional Webhook)"]
        ANL["Real-Time Dual Chart, System Health & Impact Gauge"]
    end

    ESP --> ENG
    CAM --> ENG
    VID --> ENG
    EX --> ENG
    GPS --> HTTP
    SYS --> HTTP
    HTTP --> FEED
    HTTP --> MAP
    HTTP --> CTRL
    HTTP --> ANL`,
		challenges:
			"Small floating fragments (<32² px at 640×640) represent 58% of annotations and 92.3% of missed detections, alongside CPU-only training constraints during development.",
		image: null,
		tags: [
			"Python",
			"YOLO11",
			"PyTorch",
			"OpenCV",
			"ONNX",
			"Raspberry Pi 5",
			"ESP32-CAM",
			"MLOps",
		],
		github: "https://github.com/devxbhabani/waterbody-waste-detection",
		live: "#",
	},
	{
		id: 10,
		slug: "feedback-automation",
		title: "Feedback Automation",
		featured: false,
		status: "Completed",
		date: "Nov 2026",
		year: "2026",
		category: "Tools",
		repoPrivate: false,
		desc: "Playwright automation script that batch-completes pending class and period feedback forms on the Adamas University student portal.",
		atAGlance: [
			{ value: "Playwright", label: "Chromium Automation" },
			{ value: "Batch", label: "Subjects & Period Tabs" },
			{ value: "Dry-Run", label: "Safe Preview Mode" },
			{ value: "Debug", label: "Auto Error Snapshots" },
		],
		overview: [
			"An automated Python script powered by Playwright that signs into the Adamas University Student Knowledge City Portal, traverses every pending subject and period tab, and fills out class feedback forms automatically.",
			"Built with safety and resilience in mind: it supports a DRY_RUN preview mode before submitting anything, gracefully falls back to manual login if MFA or CAPTCHAs appear, and saves full-page diagnostic screenshots whenever an interaction times out.",
		],
		problem: [
			"Completing repetitive end-of-semester feedback forms individually for every subject and period tab consumes significant time and tedious clicking.",
			"This utility automates the entire multi-tab workflow cleanly while keeping credentials local and allowing manual inspection before submission.",
		],
		highlights: [
			{
				title: "Automated Login + Manual Fallback",
				desc: "Logs in automatically and pauses gracefully for manual sign-in if CAPTCHA, MFA, or portal changes occur.",
			},
			{
				title: "Batch Subject & Tab Traversal",
				desc: "Iterates across every completed subject on the dashboard and handles multiple period tabs per subject.",
			},
			{
				title: "Flexible Form Auto-Filling",
				desc: "Selects radio ratings, sets dynamic slider values (max/min/custom), and optionally fills textarea comments.",
			},
			{
				title: "Dry-Run Mode & Debug Snapshots",
				desc: "Inspect filled forms safely without submitting and automatically capture full-page screenshots on any timeout or error.",
			},
		],
		architecture: [
			"Python Configuration (Credentials & Dry-Run)",
			"Playwright Chromium Session",
			"Subject & Period Tab Loop",
			"Error Snapshot Diagnostics",
		],
		challenges:
			"Reliably handling multi-tab DOM transitions, timing delays, and login fallbacks when portal CAPTCHAs appear.",
		image: null,
		tags: ["Python", "Playwright", "Chromium", "Automation"],
		github: "https://github.com/devxbhabani/feedback_automation",
		live: "#",
	},
];

export const featuredProjects = projects.filter((p) => p.featured);

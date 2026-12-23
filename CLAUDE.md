# Petreach — Pet Sitting SaaS Platform

## Project Overview
Petreach is a "Linktree + Calendly for pet sitters" SaaS platform. Pet sitters create professional profile pages with services, pricing, photo galleries, testimonials, and a request calendar. Pet owners can browse profiles, contact sitters, and request appointments.

**Entity:** PETREACH LLC (NJ)  
**Domain:** petreach.io  
**Stack:** React 18 (CRA) + Tailwind CSS + Redux Toolkit frontend, Spring Boot 3.4 + MySQL + Docker backend

## Architecture

### Frontend (`frontend/`)
```
src/
├── App.js                    # Root component with Google OAuth provider
├── routes/MainRoutes.js      # All route definitions
├── components/               # Shared layout components (Navbar, Breadcrumb)
├── features/
│   ├── Admin/                # Dashboard (Admin.js), Analytics, ManagePlan
│   ├── Auth/                 # Register, ClaimUsername, TrialUpsell, Billing
│   ├── Bookings/
│   │   ├── AddBookingNew/    # Customer booking flow (BookSlot, BookingDetails, BookingInvoice)
│   │   ├── Availability/     # Sitter availability management (SlotSelection, ShortSessionModal)
│   │   └── ManageBooking/    # Sitter booking management (MyBooking, Calendar)
│   ├── Create/               # Profile creation/edit (Index.js is the main entry, has LivePreview)
│   │   ├── Personal/         # Step 1: Personal info
│   │   ├── Services/         # Step 2: Services & pricing
│   │   ├── Photos/           # Step 3: Photo gallery
│   │   ├── Testimonials/     # Step 4: Testimonials
│   │   ├── SocialMedia/      # Step 5: Social links
│   │   └── Review/           # Step 6: Review & submit
│   ├── Home/                 # Homepage sections (Create, SampleProfile, Earn, Free, etc.)
│   └── Profile/              # Public profile components (Contact, Pricing, Testimonials, ImagesNew, Footer)
├── forms/                    # AuthForm, BookingFormData
├── hooks/                    # useUserRedirect
├── lib/                      # axios.js (configured instance with JWT interceptor)
├── pages/                    # Route-level pages (UserProfile, Availability, ManageBookings, PlatformAdmin, Terms, Privacy)
├── services/                 # API service functions
├── store/slice/              # Redux slices (formSlice, bookingSlice, profileSlice, homeSliceNew, invoiceSlice)
├── ui/
│   ├── cards/                # Reusable card components
│   ├── modal/                # Modals (ContactModal, CreateBookingModal, CancelBookingModal)
│   └── ui/                   # Base UI components (Button, Logo, Toggle, ProGate, Loader)
└── utils/                    # Validators, formatters, auth helpers, payload builders
```

### Backend (`src/main/java/com/example/petReach/`)
```
├── PetReachApplication.java  # Main entry point (@EnableAsync)
├── config/
│   ├── SpringSecurity.java   # Security filter chain (deny-by-default, JWT)
│   ├── CorsConfig.java       # CORS (localhost + petreach.io)
│   ├── RateLimitFilter.java  # IP-based rate limiting
│   ├── ErrorLoggingFilter.java # Auto-logs 4xx/5xx to MySQL
│   └── S3Config.java         # AWS S3 configuration
├── controller/
│   ├── AuthController.java   # Login/signup with lockout, activity tracking
│   ├── UserProfileController.java # CRUD for user profiles
│   ├── SingleUserController.java  # Public profile access (/user/{id})
│   ├── ScheduleController.java    # Availability slots
│   ├── ClientController.java      # Customer booking/cancellation
│   ├── InvoiceController.java     # Invoice generation
│   ├── EmailController.java       # Contact form emails
│   ├── ImageController.java       # S3 image upload/fetch
│   ├── PlatformAdminController.java # Admin panel endpoints + sales leads
│   └── AnalyticsController.java   # Profile view tracking
├── entity/                   # JPA entities (UserProfile, ScheduleSlot, Client, Invoice, ErrorLog, ActivityLog, SalesLead)
├── repository/               # Spring Data JPA repositories
├── service/                  # Business logic (ScheduleServiceImpl, EmailService, S3Service, ActivityTracker)
├── dto/                      # Data transfer objects
├── exception/                # GlobalExceptionHandler
└── utilis/                   # JWT utilities (JwtUtil, JwtAuthenticationFilter)
```

## Key Conventions

### Brand Colors
- Purple: `#655CBC`
- Blue: `#3B5AE6`
- Orange: `#E8945A` / `#FF6600`
- Green: `#43623D`
- Lime: `#C8F169`

### Naming
- "Request" (not "Booking") — legal positioning as SaaS, not marketplace
- "Day One Sitter" (not "Founding Sitter") — avoids ownership implications
- "Calendar Requests" — for the booking/calendar feature

### Authentication
- JWT stored in `sessionStorage` under key `jwt_token`
- User ID in `sessionStorage` under key `userId`
- Plan type in `sessionStorage` under key `plan`
- Axios interceptor auto-attaches JWT and handles 401 → redirect to /register
- Token expiry checked in `isAuthenticated()` (utils/auth.js)

### Security
- Deny-by-default Spring Security config
- Public endpoints explicitly whitelisted in SpringSecurity.java
- Rate limiting: 5/min auth, 10/min bookings, 30/min general
- hCaptcha on signup + contact forms (test key — needs real key for production)
- Honeypot fields on all public forms
- Login lockout: 5 failures → 15 min lockout
- File upload: JPEG/PNG/WebP/GIF only, 10MB max
- XSS sanitization on backend inputs
- @JsonIgnore on sensitive fields (password, couponCode, planType)

### Legal Disclaimers (critical for liability)
- **Signup:** 18+ age, independent business operator, licensing responsibility, anti-discrimination, pet owner vetting
- **Contact form:** Checkbox — software tool only, no endorsement/screening, no liability
- **Booking form:** Checkbox — 5-point numbered disclaimer with bold key terms
- **Testimonials:** "Not verified by Petreach" notice
- **Profile footer:** Self-published notice with Terms/Privacy links
- **Invoice:** "Generated by the pet sitter, not by Petreach" notice
- **All emails:** Legal footer

### Beta Configuration
- Signup requires coupon code `PETSITTER10`
- Google OAuth disabled during beta
- hCaptcha uses test key
- Email service needs Gmail/company credentials configured
- Credit card/billing page shows "coming soon" message

## Running Locally

### Frontend
```bash
cd frontend
npm install
npm start  # Runs on port 3002
```

### Backend (Docker)
```bash
docker compose up --build -d  # Starts MySQL + Spring Boot
```
- API: `http://localhost:8080`
- MySQL: `localhost:3306` (root/root, database: petreach)

### Environment Variables
- `.env.local` — AWS keys, Google secrets, Gmail credentials, JWT secret
- `REACT_APP_API_BASE_URL` — backend URL
- `REACT_APP_HCAPTCHA_SITE_KEY` — hCaptcha site key

## Production (Railway)
- **Frontend:** `www.tailsurf.com` (Railway service "tailsurf")
- **Backend:** `merry-mindfulness-production-b8ca72b1.up.railway.app` (Railway service "merry-mindfulness")
- **MySQL:** Railway MySQL plugin with persistent volume
- **Project:** "miraculous-reverence" on Railway
- Backend env vars configured in Railway Variables (mirrors .env.local with Railway MySQL references)

## Admin Panel
- URL: `/platform-admin`
- Password: `tailsurf2026admin`
- Features: Overview stats, error logs, activity feed, user management, sales pipeline

## Important Notes
- After Java changes, rebuild Docker: `docker compose up --build -d`
- Sarah Reel (user ID 3) is the demo profile at `/profile/sample-profile-3`
- The `fetchImgs` service handles both S3 keys and direct URL paths
- Profile completeness is calculated from 8 fields in the sidebar
- Delete account is self-service with 3-step confirmation (type DELETE)

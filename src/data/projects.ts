export const projects = 
[
  {
    id: "membership-manager",
    title: "Membership Manager",
    short: "Subscription management for any business",
    description:
        "The Membership Manager is a centralized platform designed to help businesses efficiently manage customers, membership plans, subscriptions, payments, renewals, and cancellations. It was built to simplify subscription management and eliminate the challenges of handling multiple customers and payment records manually. Managing subscriptions through spreadsheets or paperwork can be time-consuming, confusing, and prone to human error. This system solves these problems by providing an organized and reliable way to manage membership data, track active and expired subscriptions, monitor payments, and handle renewals. It helps businesses save time, reduce administrative errors, improve productivity, and maintain better control over their subscription operations.",
    features: ["Login with JWT", "Member and plan management", "Role-based middleware"],
    tech: ["React", "Node", "Express", "PostgreSQL"],
    github: "https://github.com/SADITYA-ux/Subscription_Managment_System",
    demo: null,
    video: null,
    featured: true,
},
{
    id: "rent-managment",
    title: "Rent Management",
    short: "Rent management for buildings, hotels, and rental properties",
    description:
        "The Rent Management System is a centralized platform designed to help property owners and administrators efficiently manage rental properties, rooms, tenants, rental plans, and payment schedules. It was built to simplify the process of managing rental operations and reduce the difficulties of handling tenant information, room availability, rental dates, and payment records manually. Managing multiple rooms, customers, rent schedules, and property details through paperwork or spreadsheets can become confusing, time-consuming, and prone to errors. This system solves these problems by providing an organized way to manage rooms, register tenants, track rental periods, monitor payments, and manage user roles and permissions. It helps property owners save time, maintain accurate records, improve organization, and manage their rental businesses more efficiently.",
    features: [
        "Room and customer management",
        "Rental plans and date management",
        "Role and permission management"
    ],
    tech: ["React", "Node", "Express"],
    github: "https://github.com/SADITYA-ux/Rent-Management-System",
    demo: null,
    video: null,
    featured: true,
},
{
  id: "payment-gateway",
  title: "Payment Gateway",
  short: "A reusable payment service that other apps plug into for checkout.",
  description:
    "A standalone payment gateway built to be reused across my other projects. A client app creates a payment, the user is sent to a hosted payment page, and the app then verifies the result server to server instead of trusting the redirect. It runs on a mock provider first, with the design kept ready so a real provider like eSewa or PayPal sandbox can be added behind the same interface.",
  features: [
    "Create-payment and payment-status API endpoints with a hosted payment page",
    "Payment lifecycle with four states: pending, success, failed, and refunded",
    "Pending payments expire automatically so abandoned attempts don't stay open",
    "Server-to-server verification of payment results",
    "Provider interface with a mock provider that simulates instant success or failure",
  ],
  tech: ["Node.js", "Express", "TypeScript", "React", "MongoDB", "Mongoose"],
  github: "https://github.com/SADITYA-ux/payment-gateway",
  demo: null,
  video: null,
  featured: true,
},
]
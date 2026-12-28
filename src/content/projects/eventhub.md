---
title: "EventHub — Web Ticketing Platform"
summary: "Web-based ticketing platform for discovering events, booking tickets, managing event sales, and validating attendee check-ins."
year: "2026"
role: "Full-Stack Developer"
category: "Full-Stack"
status: "ITS Coursework"
stack:
  - "React"
  - "PostgreSQL"
  - "TypeScript"
  - "REST APIs"
# Uncomment and fill in your real URLs:
links:
  - label: "GitHub"
    url: "https://github.com/Kresnananta/EventHub-Basdat"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
featured: false
order: 9
draft: false
---

## Overview

Developed with Rahmat Maulana at Institut Teknologi Sepuluh Nopember (ITS), EventHub is a web-based ticketing platform covering both attendee browsing/booking and organizer sales and check-in operations.

## Implementation

- Built **React** interfaces for event discovery, ticket booking flows, and organizer sales dashboards.
- Backed bookings, sales tracking, and attendee check-in validation with a **PostgreSQL** schema and REST endpoints.

## Takeaways

- **Model ticket states explicitly:** Keeping booking, payment/sales, and check-in validation as distinct database states prevented duplicate check-ins and simplified organizer views.

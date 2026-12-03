# KGN GARMENTS — Men's Jeans E-Commerce Platform

Full-stack **men's jeans** e-commerce storefront built with **React, TypeScript, Vite, Tailwind CSS, Express, and MongoDB (Mongoose)**.

## Business Details
- **Store:** KGN GARMENTS
- **Address:** Muradi Road, Batla House Chowk, Okhla, New Delhi 110025, India.
- **WhatsApp Support:** `+91 7838359013` (`https://wa.me/9197838359013`)

## Features
- **Six Exclusive Men's Jeans Categories:** Wide Leg Jeans, Bootcut Jeans, Straight Fit Jeans, Slim Fit Jeans, Baggy Jeans, and Skinny Fit Jeans — 30 full-length male product listings with colour & waist size filtering.
- **Denim Colours & Waist Sizes 28–38:** Light Blue, Sky Blue, Classic Blue, Dark Blue, Washed Blue, Black, Faded Black, and Grey.
- **Automatic Right-to-Left Sliders:** Hero slider, Men's Jeans Categories slider, Featured Men's Jeans, Best Selling Jeans, New Arrivals, and Popular Jeans Styles with touch swipe, pause on interaction, and reduced-motion support.
- **Product Gallery, Back-View Slot & Zoom:** Front view full-length display, matching secondary/back view or clear Back View placeholder with live WhatsApp photo request, full-screen enlargement, zoom +/-/mouse-wheel, and pinch-to-zoom.
- **WhatsApp Order Preparation & Google Maps:** Shopping bag calculations (`localStorage` persisted), WhatsApp order summary sender, embedded Google Maps, Google Maps place link, and Get Directions.

## Local Development

1. Copy `.env.example` to `.env` and configure your environment variables (`MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`). Note: without `MONGODB_URI`, the server falls back to an ephemeral in-memory store.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run backend API and frontend dev server:
   ```bash
   npm run server
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

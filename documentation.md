# Technical Documentation: DeviceDigest Comparison Engine

## 1. Project Overview
**DeviceDigest** is a high-performance, information-dense technical registry and comparison engine designed specifically for the Indian consumer electronics market (Smartphones and Laptops). It utilizes an "Industrial UI Design" philosophy, prioritizing high information density, heavy typography, and responsive grid layouts to provide professional-grade technical insights.

## 2. Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + ShadCN UI (Radix UI Primitives)
- **AI Engine**: Google Genkit + Gemini 2.5 Flash
- **Icons**: Lucide React
- **Data Architecture**: Split-Data JSON Registry (Engineered for high density)

## 3. Core Functionalities
### 3.1. High-Density Technical Catalog
A verified registry of over 100+ devices available in the Indian market. Unlike standard retail sites, DeviceDigest records granular specifications such as PWM Dimming frequencies and NPU AI performance metrics.

### 3.2. Advanced Matrix Filtering
A conditional logic engine that allows users to refine the catalog based on:
- **Registry Type**: (Smartphones vs. Laptops) with dynamic brand updates.
- **Price Matrix**: Interactive range selection in Indian Rupee (₹).
- **Engineering Rating**: Quality scores based on technical benchmarks.

### 3.3. AI Comparison Matrix
Powered by Google Genkit, this feature provides real-time expert summaries. It analyzes raw technical data to provide a human-readable synthesis of device advantages, ideal use cases, and technical trade-offs.

## 4. Data Specification Schema
The system utilizes a specialized schema to maintain technical authority:
- **Laptops**: Graphics TGP (Total Graphics Power), Thermal Architecture (Vapor Chambers/Liquid Metal), NPU TOPS, Delta-E Color Accuracy.
- **Smartphones**: PWM Dimming (Hz), Peak Brightness (Nits), Camera Sensor Models, Thermal Dissipation surface areas.

## 5. Market Integration
- **Region**: India (Verified regional availability).
- **Currency**: Indian Rupee (₹) with native formatting.
- **Retail Integration**: Programmatically validated links to Amazon.in, Flipkart, and Official OEM Portals.

## 6. UI/UX Design Philosophy
The interface follows a "Modern Industrial" aesthetic:
- **Typography**: Heavy, condensed headers to convey technical authority.
- **Color Palette**: A professional Blue-accented theme (`#3b82f6`) defined via CSS variables.
- **Persistent Tray**: A custom-built state management solution for multi-device selection across different categories.

## 7. Performance & Stability
- **Hydration Logic**: Components use a specialized mount-check to prevent SSR/Client mismatches.
- **Memoized Filtering**: Large datasets are processed using React's `useMemo` to ensure zero-lag interactions.
- **Responsive Grid**: Adaptive layouts that maintain information density across mobile, tablet, and desktop views.

---
**Submitted by:** [Student Name/Team]
**Project Title:** DeviceDigest Technical Prototype
**Date:** March 2024

AgriVoice - Agriculture Feedback Platform

[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Overview

AgriVoice is a modern, user-friendly feedback collection platform designed specifically for the agricultural community. It bridges the gap between farmers, agricultural experts, and policymakers by providing a space to share insights, challenges, and solutions related to current farming situations.

Features

Core Features (Mandatory Requirements)
- Feedback Form - Collects user name and feedback message
- Form Validation - Prevents empty submissions with user-friendly alerts
- Dynamic Feedback List - Displays all submitted feedback entries in real-time
- Local Storage Persistence - Data persists even after page refresh
- elete Functionality - Remove individual feedback entries
- Responsive Design - Works seamlessly on desktop, tablet, and mobile devices

Enhanced Features (Bonus)
- Agriculture-Themed UI - Contextual design with farming aesthetics
- Agricultural Statistics - Real-time farming data visualization
- Challenge Cards - Highlights current agricultural issues
- Local Storage Integration - No backend required, works offline
- Modern Glass-morphism Design - Contemporary UI with blur effects and gradients
- Mobile-First Responsive - Optimized for all screen sizes

Tech Stack

Frontend
- React 18 - UI library with hooks for state management
- Vite- Next-generation build tool for fast development
- CSS3 - Custom styling with modern features (Flexbox, Grid, Animations)
- Font Awesome 6- Icon library for visual enhancements
- Google Fonts (Inter) - Modern, readable typography

Development Tools
- Git- Version control
- GitHub- Code repository hosting
- Vercel- Deployment and hosting platform
- ESLint - Code quality and linting

Usage Guide
1. Submit Feedback
Enter your Name in the first input field

Enter your Feedback in the textarea

Click the "Submit feedback" button

Your feedback appears instantly in the right panel

2. View All Feedback
Scroll through the Feedback Entries section on the right

Each entry shows: Name, Message, Timestamp, and Delete button

3. Delete Feedback
Find the feedback entry you want to remove

Click the red "Delete" button on that card

Entry is removed immediately (also removed from storage)

4. Data Persistence
Close your browser and reopen the app

All feedback entries are still there (saved in local storage)

No login required

# propertyapp
# Property App

A React Native mobile application for browsing, managing, and listing properties. Built with **Expo** and **Supabase** for authentication and backend services.

---

## Features

- **User Authentication**
  - Sign up with email and password
  - Login with email and password
  - Logout

- **Dashboard**
  - View available properties
  - Welcome message with user info

- **Property Management**
  - Fetch property data from Supabase
  - Display property cards with title, description, and price

- **Navigation**
  - Seamless navigation between Login, Signup, and Dashboard screens using React Navigation

- **Responsive UI**
  - Works on both iOS and Android
  - Keyboard-aware forms

---

## Screens

1. **Login Screen** – Login with email/password, navigate to Signup or Dashboard.  
2. **Signup Screen** – Create a new account and automatically go to Dashboard.  
3. **Dashboard** – Main app screen showing properties and logout option.

---

## Technologies Used

- **React Native** (with Expo)
- **Supabase** (Authentication & PostgreSQL database)
- **React Navigation** (Stack navigation)
- **React Native Safe Area Context**
- **Expo StatusBar**
- **Environment Variables** (`.env`) for Supabase keys

---

## Setup Instructions

1. **Clone the repository:**

```bash
git clone https://github.com/emee144/PropertyApp.git
cd PropertyApp
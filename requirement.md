# Requirement Document - SchemeSathi

## 1. Project Overview
**SchemeSathi** is an AI-powered government scheme explainer platform designed to help citizens across various demographics (Farmers, Students, Women, Senior Citizens, Startups) easily access and understand government schemes. The platform aims to bridge the information gap by providing a user-friendly, multilingual interface.

## 2. Target Audience
-   **Farmers**: Seeking agricultural subsidies and support.
-   **Students**: Looking for scholarships and educational grants.
-   **Women**: Searching for empowerment and welfare schemes.
-   **Senior Citizens**: Needing pension and healthcare information.
-   **Entrepreneurs/Startups**: Looking for funding and business support.

## 3. Functional Requirements

### 3.1 Authentication & User Management
-   **Login System**: Users must log in to access detailed scheme information.
-   **Demo Credentials**: Pre-configured demo access (`abc@gmail.com` / `abc123`).
-   **Auth Guard**: Protected routes (`govt_scheme.html`, `schemes.html`) must redirect unauthenticated users to the login page.
-   **Persistence**: Login state should persist via LocalStorage.

### 3.2 Scheme Discovery & Management
-   **Categorization**: Schemes must be categorized by target group (Farmers, Students, Women, Seniors, Startups).
-   **Search Functionality**:
    -   Global search bar on the home page.
    -   Category-specific filtering on the "All Schemes" page.
-   **Scheme Details**: Each scheme card must display:
    -   Title and Description.
    -   Benefits and Eligibility criteria.
    -   "View Details" button for deep linking.

### 3.3 Multilingual Support
-   **Language Selection**: Users can switch between English, Hindi, and regional languages (Tamil, Telugu, Kannada, Malayalam).
-   **Dynamic Translation**: Content (UI labels, scheme descriptions) must update dynamically without page reload.

### 3.4 User Interface (UI)
-   **Responsive Design**: The website must be fully functional on mobile, tablet, and desktop devices.
-   **Navigation**: Sticky, accessible navigation bar with links to Home, Schemes, About, and Help.
-   **Feedback Mechanisms**: Toast notifications for "Coming Soon" features and broken links.

## 4. Non-Functional Requirements

### 4.1 Performance
-   **Load Time**: Pages should load quickly (optimized images and minified assets).
-   **Smooth Interactions**: Animations (scroll reveal, hover effects) should run at 60fps.

### 4.2 Accessibility & Usability
-   **Readability**: Use of modern, legible fonts (Poppins) and high-contrast colors.
-   **Visual Hierarchy**: Clear distinction between headings, body text, and interactive elements.

### 4.3 Security
-   **Client-Side Validation**: Inputs (login forms) must be trimmed and validated before processing.
-   **Fallbacks**: Critical paths (like login) should have inline fallbacks in case of script loading failures.

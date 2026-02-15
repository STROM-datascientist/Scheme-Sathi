# Design Document - SchemeSathi

## 1. System Architecture
**SchemeSathi** is built as a **Static Web Application** using client-side technologies. It relies on the browser for rendering, state management (LocalStorage), and logic execution.

-   **Frontend**: HTML5, CSS3, JavaScript (ES6+).
-   **State Management**: Browser `localStorage` for session persistence.
-   **Data Source**: Hardcoded JSON objects within `script.js` (mimicking an API response).

## 2. File Structure
The project follows a standard, organized web development structure:

```
Scheme_Sathi/
├── css/
│   ├── style.css       # Global styles, variables, responsive rules
│   └── chatbot.css     # Styles for the chatbot component
├── js/
│   ├── script.js       # Core logic (Auth, Translation, Rendering)
│   └── chatbot.js      # Chatbot interaction logic
├── images/
│   └── [Assets]        # Logos, banners, scheme icons (SVG, WebP, AVIF)
├── index.html          # Redirect to Login
├── login.html          # Authentication Entry Point
├── govt_scheme.html    # Main Dashboard / Home Page
├── schemes.html        # Comprehensive Filterable Scheme List
└── [Category_Pages]    # farmer_schemes.html, student_schemes.html, etc.
```

## 3. UI/UX Design

### 3.1 Design Philosophy
-   **Professional & Trustworthy**: Using a "Government Tech" aesthetic with a modern twist.
-   **Clean & Accessible**: High whitespace, clear typography, and distinct call-to-action buttons.
-   **Glassmorphism**: Used in the Navbar and search bars to update the visual feel to current design trends.

### 3.2 Color Palette
-   **Primary Green**: `#1B5E20` (Growth, Agriculture, Trust)
-   **Secondary Green**: `#4CAF50` (Action, Success)
-   **Accent Gold**: `#FFC107` (Highlight, Important UI elements)
-   **Dark Theme (Footer)**: `#111111` (Professional grounding)
-   **Background**: White `#FFFFFF` and Light Gray `#F9F9F9` for content areas.

### 3.3 Typography
-   **Font Family**: `Poppins`, sans-serif.
-   **Weights**:
    -   *Light (300)*: Body text
    -   *Regular (400)*: Standard labels
    -   *Semi-Bold (600)*: Headings and Keys
    -   *Bold (700)*: Hero titles and Emphasis

### 3.4 Key Components
-   **Glass Navbar**: Sticky header with backdrop-blur, shrinking effect on scroll.
-   **Hero Carousel**: 3D-tilted image slider for featured schemes.
-   **Scheme Cards**: "App Store" style cards with hover lift, shadow depth, and clear action buttons.
-   **Footer**: Multi-column dark layout with quick links and social placeholders.

## 4. Key Modules

### 4.1 script.js
-   **`checkAuth()`**: Verifies login state on page load.
-   **`login(username, password)`**: Validates credentials against hardcoded demo values.
-   **`updateLanguage(lang)`**: Updates text content based on `data-i18n` keys.
-   **`renderSchemes(category)`**: dynamically generates HTML for scheme cards based on the selected category filter.

### 4.2 style.css
-   **Variables**: Uses CSS Custom Properties (`--primary-color`, `--header-bg`) for consistent theming.
-   **Responsive Rules**: Media queries (`@media (max-width: 768px)`) ensure mobile compatibility for grid layouts and navigation.

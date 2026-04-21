# LUMIÈRE - Premium Fashion E-Commerce

This is a dynamic, realistic fashion e-commerce web application front-end built for Assignment 3. The project demonstrates modern web design principles, featuring a premium aesthetic, smooth animations, and dynamic product rendering.

## Features

- **Modern UI/UX:** Crystal clear, premium aesthetic with smooth hover animations and micro-interactions.
- **Responsive Design:** Fully responsive layout built with Bootstrap 5, optimized for mobile, tablet, and desktop views.
- **Dynamic Product Loading:** Products are stored as an array of JavaScript objects and dynamically injected into the DOM upon page load.
- **Category Filtering:** Users can filter products by categories (All, Men, Women, Accessories) seamlessly without page reloads.
- **Cart Functionality:** A functioning "Add to Cart" button that updates the cart counter in the navigation bar with a subtle pulse animation.
- **Sticky Navigation:** A modern navigation bar that becomes sticky and slightly opaque when scrolling down the page.

## Technologies Used

- **HTML5:** Semantic HTML structure.
- **CSS3:** Custom styling, variables, keyframe animations, and transitions.
- **JavaScript (Vanilla):** DOM manipulation, event handling, and dynamic data rendering.
- **Bootstrap 5 (CDN):** For grid layout, utility classes, and responsiveness.
- **Bootstrap Icons (CDN):** Scalable vector icons for the UI.
- **Google Fonts:** Utilizing the 'Outfit' font family for a sleek, contemporary typography feel.

## Project Structure

```
/Assignment 3
│
├── index.html       # The main HTML structure
├── style.css        # Custom premium styling and animations
├── script.js        # JavaScript logic for products, filters, and cart
├── README.md        # Project documentation
│
└── /images          # Product and hero banner images
    ├── hero.png
    ├── men.png
    ├── women.png
    └── accessory.png
```

## How to Run

1. Clone or download this repository.
2. Ensure you have the entire folder intact (with the `images` directory).
3. Open `index.html` in any modern web browser (Google Chrome, Firefox, Safari, Edge).
4. No build process or local server is strictly necessary for this static front-end, though using a live server extension (like in VS Code) is recommended for the best development experience.

## Design Decisions

- **Why Vanilla CSS and JS?** While frameworks like React or Tailwind are powerful, this project demonstrates core competencies in standard web technologies while still achieving a high-end, production-ready result.
- **Avoidance of Generic Bootstrap Look:** Bootstrap was strictly used for its grid and structural utilities. The design layer was entirely written in custom CSS to ensure a unique, premium brand feel (LUMIÈRE).

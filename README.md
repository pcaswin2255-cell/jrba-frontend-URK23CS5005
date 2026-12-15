# Thendral Organics – Shop

A responsive, accessible online shopfront for **Thendral Organics** (Coimbatore), built with plain HTML, CSS, and JavaScript.

## Live Site

- GitHub Pages: `https://<your-username>.github.io/jrba-frontend-<RegisterNumber>/`
- Repository: `https://github.com/<your-username>/jrba-frontend-<RegisterNumber>`

## How to Run Locally

Because the site loads product data using `fetch("data/products.json")`, open it through a local HTTP server (do not double-click `index.html` via `file://`):

1. **VS Code Live Server**: Right-click `index.html` and choose **Open with Live Server**.
2. **Python**: Run `python -m http.server 8000` inside the project folder and open `http://localhost:8000`.

## Project Structure

- `index.html` – Semantic page layout, product section, and accessibility landmarks
- `css/style.css` – Mobile-first responsive CSS Grid and brand theme variables
- `js/app.js` – Product loading (`fetch`), category filtering, and live search
- `js/cart.js` – Shopping cart logic (`addToCart`, `removeFromCart`, `getCartTotal`, `renderCart`)
- `data/products.json` – Product catalog data (10 organic products)
- `BUGS.md` – Documentation of the 6 bugs fixed in `js/cart.js`

# E-commerce Storefront

[Live demo](https://faresxmohamed.github.io/Ecommerce-App-__-HTML-CSS-JS/)

A storefront demo for electronics and appliances. The home page reads its items from `products.json` and displays them in Swiper carousels. You can add favorites, change cart quantities and see the total update. The cart and favorites are saved in the browser.

## Run it locally

Serve the repository folder over HTTP so the product list can load. For example, with Python 3:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. The checkout form sends entries to a Google Apps Script endpoint; it's a demo, not a payment flow. Don't enter real delivery or contact details when trying it out.

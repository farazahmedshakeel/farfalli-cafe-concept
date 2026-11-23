# Farfalli café concept: customer flows

The original LMIT homepage offers a homepage, a separate menu, an English link and a visit section. This isolated prototype adapts those customer journeys to one bilingual Farfalli page. It does not change the original site, its menu backend, Cloudflare deployment, or any POS code.

## Flow and test inventory

- Home: Arabic RTL on first load, business type and Abha visible, restaurant menu photography and a clear independent-concept notice. Logo and footer links return to the home section.
- Menu: Header and hero links land at the menu heading. Nine highlights display by default and filter by pizza, pasta, kitchen or café. Buttons expose their pressed state and stay usable by keyboard. Current selections are preserved when the language changes.
- Language: English LTR and Arabic RTL in both directions, localized page title/navigation/controls, shareable language URL, working history, and section hashes preserved.
- Visit: Header and hero links land on the address. Directions opens the known Maps listing. Phone opens a device's dialer with the listed number; no call is placed during QA. Number and address remain visible as fallbacks.
- Sources: Rating and menu sources open separate tabs. Do not present a third-party menu as locally maintained, show prices, or claim today's hours.
- Visual QA: 1440px desktop and 375px phone in both languages, plus 320px and short desktop checks. Inspect the first viewport, menu default and filtered state, visit and footer. Test missing or unknown language, JavaScript disabled, and the browser Back button. Check console, assets, contrast, focus, and overflow.

## Public facts and assets

- [Kandal business listing](https://kandal.sa/stores?category=mtaaam-okafyhat&city=%D8%A3%D8%A8%D9%87%D8%A7&page=9): 4.5/5 from 2,881 reviews, King Fahd Road, Al Arin, Abha 62528.
- [Tripadvisor business listing](https://ar.tripadvisor.com/Restaurant_Review-g298542-d23100184-Reviews-Abha_Asir_Province.html): restaurant name, Italian/pizza/café classification, phone, and location near Broast Almadina.
- [Google Maps listing](https://g.page/Farfalli?share): business location and QR-menu destination. The [Farfalli FineDine menu](https://qr.finedinemenu.com/farfyly/menu/64cfe4e978ffb800146315d2) loaded successfully in a browser. A third-party menu listing is not a standalone business website. No standalone site was found.
- [Saudi dining guide](https://besteaterys.com/%d9%85%d8%b7%d8%b9%d9%85-%d9%81%d8%a7%d8%b1%d9%81%d9%8a%d9%84%d9%8a-%d8%a7%d9%84%d8%a5%d9%8a%d8%b7%d8%a7%d9%84%d9%8a-%d8%a7%d8%a8%d9%87%d8%a7/): reports menu examples, not current availability. Hours differ across listings, so visitors are directed to call.
- The wordmark is typeset, not an official logo. Local fonts ship with their Open Font Licenses.

## Photo credits and source dimensions

The production-size WebP files are not upscaled. No verified native 4K photo was found. The selected images are included only for this private design review. Credits are not a license; obtain the rights holders' authorization or replace the photos with supplied assets before publishing.

| Placement | Source photo | Native pixels |
| --- | --- | --- |
| Hero | [Neapolitan Margherita, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/ade55664-ff11-49df-99e8-7a75c71d35f1.jpeg) | 2048 × 1365 |
| Menu | [Neapolitan Burrata, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/095d265b-c4bb-4a4c-b2a1-ea78e900417d.jpeg) | 2048 × 1365 |
| Menu | [Farfalli di Pollo, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/5cc3ff3e-8824-48c9-b33b-63f3c1c365a8.jpeg) | 2048 × 1365 |
| Menu | [Cappuccino, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/dec48c0e-d7b4-4aa2-bab5-6c7eb2fab541.png) | 750 × 422 |
| Menu | [Farfalli Salad, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/2227bacf-18e1-421e-82b3-df270fbf6bf6.jpeg) | 2048 × 1365 |
| Menu | [Fettuccine Alfredo, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/365952b4-df64-41bd-b3b1-33cf7d6dfd8d.jpeg) | 2048 × 1365 |
| Menu | [Mojito, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/724f4a22-7cd2-43fa-b69d-a918e1fef1e9.jpeg) | 750 × 500 |
| Menu | [Arancini, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/b87e488c-c0ff-4040-90aa-60b128dbf283.jpeg) | 2048 × 1365 |
| Menu | [Grilled Salmon, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/539c537d-0e27-43ca-af18-137b884dc97c.jpeg) | 2048 × 1365 |
| Menu | [Iced Spanish Latte, Farfalli on FineDine](https://media.finedinemenu.com/GaWBk-mTg/5bdf2878-54e7-4c1c-bed4-ebcd194effae.jpeg) | 750 × 500 |
| Visit | [Farfalli interior, Tripadvisor](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/25/9a/b0/farfalli.jpg) | 1280 × 598 |

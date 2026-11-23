# Farfalli café concept: customer flows

The original LMIT homepage offers a homepage, a separate menu, an English link and a visit section. This isolated prototype adapts those customer journeys to one bilingual Farfalli page. It does not change the original site, its menu backend, Cloudflare deployment, or any POS code.

## Flow and test inventory

- Home: Arabic RTL on first load, business type and Abha visible, illustrative hero, and clear independent-concept notice. Logo and footer links return to the home section.
- Menu: Header and hero links land at the menu heading. All three categories display by default, filter individually, and reset. Buttons expose their pressed state and stay usable by keyboard. Current selections are preserved when the language changes.
- Language: English LTR and Arabic RTL in both directions, localized page title/navigation/controls, shareable language URL, working history, and section hashes preserved.
- Visit: Header and hero links land on the address. Directions opens the known Maps listing. Phone opens a device's dialer with the listed number; no call is placed during QA. Number and address remain visible as fallbacks.
- Sources: Rating and menu sources open separate tabs. Do not present a third-party menu as locally maintained, show prices, or claim today's hours.
- Visual QA: 1440px desktop and 375px phone in both languages, plus 320px and short desktop checks. Inspect the first viewport, menu default and filtered state, visit and footer. Test missing or unknown language, JavaScript disabled, and the browser Back button. Check console, assets, contrast, focus, and overflow.

## Public facts and assets

- [Kandal business listing](https://kandal.sa/stores?category=mtaaam-okafyhat&city=%D8%A3%D8%A8%D9%87%D8%A7&page=9): 4.5/5 from 2,881 reviews, King Fahd Road, Al Arin, Abha 62528.
- [Tripadvisor business listing](https://ar.tripadvisor.com/Restaurant_Review-g298542-d23100184-Reviews-Abha_Asir_Province.html): restaurant name, Italian/pizza/café classification, phone, and location near Broast Almadina.
- [Google Maps listing](https://g.page/Farfalli?share): business location and [FineDine QR-menu destination](https://qr.finedinemenu.com/farfyly?table=sample). A third-party menu link is not a standalone business website. No standalone site was found.
- [Saudi dining guide](https://besteaterys.com/%d9%85%d8%b7%d8%b9%d9%85-%d9%81%d8%a7%d8%b1%d9%81%d9%8a%d9%84%d9%8a-%d8%a7%d9%84%d8%a5%d9%8a%d8%b7%d8%a7%d9%84%d9%8a-%d8%a7%d8%a8%d9%87%d8%a7/): reports menu examples, not current availability. Hours differ across listings, so visitors are directed to call.
- Photographs were generated for the prototype and are labeled as illustrative. The wordmark is typeset, not an official logo. Local fonts ship with their Open Font Licenses.

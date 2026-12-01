# Credits and licences

## Photographs

All photographs on the public website are generic stock images from [Pexels](https://www.pexels.com/license/). They are used for atmosphere only and are labelled “Representative image”. They are **not** photographs of Zaman’s Arabian Food, its kitchen, staff, interiors or plated dishes.

| File | Subject (descriptive) | Photographer | Source |
| --- | --- | --- | --- |
| `assets/images/mandi-*.webp` | Rice and grilled chicken platter | Aboodi Vesakaran | https://www.pexels.com/photo/food-photography-18698228/ |
| `assets/images/spread-*.webp` | Middle Eastern spread with breads, dips and grills | Polina Tankilevitch | https://www.pexels.com/photo/traditional-foods-over-white-ceramic-tiles-6419720/ |
| `assets/images/kunafa-*.webp` | Kunafa with pistachios | Shameel Mukkath | https://www.pexels.com/photo/close-up-shot-of-an-arabic-food-on-plate-6262158/ |
| `assets/images/hummus-*.webp` | A plate of hummus | Kaboompics | https://www.pexels.com/photo/plate-with-hummus-4964100/ |
| `assets/images/kebab-grill-*.webp` | Kebabs on a grill | Narda Yescas | https://www.pexels.com/photo/kebab-on-black-metal-grill-1566872/ |
| `assets/images/kebab-flame-*.webp` | Kebab skewers over a flame | Aziza Mohammed | https://www.pexels.com/photo/grilled-kebab-skewers-in-sana-a-yemen-31249587/ |

Original downloads are stored in `assets/images/src/` and converted to WebP at build time.

## Fonts

Self-hosted through the SIL Open Font License:

- [Cormorant](https://github.com/CatharsisFonts/Cormorant) (variable), via Fontsource
- [Manrope](https://github.com/sharanda/manrope) (variable), via Fontsource
- [Noto Naskh Arabic](https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic), via Fontsource

## Logo

The logo (`assets/brand/`, favicon, app icons, OG image) is an original design made for this site. Its letterforms are vector outlines shaped with HarfBuzz from two SIL Open Font License fonts: **Amiri Bold** (Khaled Hosny) for the Arabic calligraphy «زمان», and **Cinzel** (Natanael Gama) for the English lockup. Outlines are embedded as paths, so no font is loaded at runtime. The source script and licences are in `brand-src/`.

## Menu and branch facts

Reference menu prices, branch addresses and listed phone numbers were taken from the project research brief (`brief/research-brief.txt`), which compiled public listings. They are not confirmed dine-in prices or, in the case of the Vijaya Nagar Colony number, a confirmed official phone line.

## 3D libraries and models

The public site’s optional 3D atmosphere is built with:

- [three.js](https://github.com/mrdoob/three.js) (MIT licence)
- [GSAP](https://gsap.com) with ScrollTrigger, used under the standard no-charge licence
- [Lenis](https://github.com/darkroomengineering/lenis) (MIT licence)

The lantern, brass dallah and mandi platter in the hero are original procedural models (no third-party glTF). They are stylised decorations, not photographs of the restaurant’s service ware.

Branch distance suggestions use published coordinates for the Santosh Nagar listing and the listed Syed Azam Colony / Hussaini Masjid area for the Vijaya Nagar Colony branch. They are a guide only.

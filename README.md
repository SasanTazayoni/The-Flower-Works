# The Flower Works

![HTML](./tech/html.png) ![CSS](./tech/css.png) ![Typescript](./tech/typescript.png) ![React](./tech/react.png) ![NextJS](./tech/next.png) ![Gitpod](./tech/gitpod.png) ![Claude](./tech/claude.png) ![Vercel](./tech/vercel.png) ![Hostinger](tech/hostinger.png) ![ESLint](tech/eslint.png)

Welcome to The Flower Works README file! This has all the essential information about the florist business website.

## Introduction

The Flower Works is a renowned family-run florist specialising in exquisite floral arrangements and services. It is a real business located in West London and has an online presence mainly via Instagram.

I designed and built this website for The Flower Works as a real client project, creating a modern and fully responsive online presence for the business from the ground up.

- **Current version (Next.js):** [the-flower-works.vercel.app](https://the-flower-works.vercel.app/). This is a preview deployment and is hidden from search engines.
- **Live business domain:** [theflowerworks.co.uk](https://theflowerworks.co.uk) on Hostinger still serves the previous static HTML version of the site. It will move to the Next.js version at a later date.

![The Flower Works website on various devices](documentation/responsiveness.png)

## User Experience (UX)

### User Stories

- As a user, I want to be able to understand the business brand at a first look.
- As a user, I want to be able to see the prices of products without having to search through various pages.
- As a user, I want to be able to browse through a variety of floral arrangements to see what is available to me.
- As a user, I want to be able to contact someone to ask specific questions and make delivery orders.
- As a user, I want to be able to find the business location.
- As a user, I want to be able to navigate around the website easily.

### Design

Colour scheme:

![Color Swatches](documentation/colors.png)

This combination creates a visually appealing and captivating colour palette that is both vibrant and harmonious.

### Typography

- 'Playfair Display' is the font used for headings with a fallback of the font-stack 'Arial, Helvetica, sans-serif'. Playfair Display is aesthetically pleasing and easily readable. From the multiple suggestions online, this seemed like the most appropriate choice due to its vintage appeal.
- 'Roboto' is the font used for the body text with a fallback of the font-stack 'Arial, Helvetica, sans-serif'. Roboto is optimised for web usage and is a popular pairing with Playfair Display. Roboto is also renowned for its versatility, visual appeal and accessibility therefore was a natural choice for the body text.

### Imagery

The images play a vital role in terms of the user experience on a florist website. They are able to captivate visitors and convey the beauty and essence of flowers in a way that words alone cannot. All images apart from the hero image have been supplied by the business owner and are used with permission. The hero image is from Pexels.

- The logo image is a simple but effective icon that can be reused across many other platforms representing the business brand.
- The hero image is purposely vibrant and beautiful and gives a positive association with the business.
- The image on the about page shows a view of the front of the business.
- The services images show a sample of some of the flowers offered by the business.
- The gallery has been carefully designed with images that are Photoshop-edited so that they are aligned centrally, showing the flowers clearly. This page is extremely important for customers and therefore extra effort has been put into its design so that all images are clear and of high-quality on all screen sizes.
- The contact page features an image of the business owner.

### Overview

The website is thoughtfully crafted to emanate a vibrant sense of beauty. It seamlessly combines accessibility with small yet impactful features, creating a modern, artistic and elegantly simplistic design.

## Features

### Current features

- All pages are designed using Responsive Design and are fully responsive on all devices.
- Each page includes a footer with navigation links, the company logo, links to the Terms & Conditions and Privacy Policy, and copyright information.
  <br>
  <br> ![Footer](documentation/footer.png)
  <br>
- The navigation menu collapses into a drop-down menu on smaller viewports. It closes when a page is chosen, when Escape is pressed or when you tap outside it, and the current page is highlighted in both menus.
- The company logo only displays an icon in smaller viewports for simplicity.
  <br>
  <br> Logo:
  <br>
  <br> ![Logo](public/images/flowerworkslogo.png)
  <br> Small logo:
  <br>
  <br> ![Logo](public/images/flowerworkslogosmall.png)
  <br>
- Instagram icon has a tooltip hover-effect for clarity.
  <br>
  <br> ![Tooltip screenshot](documentation/tooltip.png)
  <br>
- The drop-down menu on the navigation bar has small icons as bullet points that represent the text.
  <br>
  <br> ![Drop-down menu for small screens](documentation/dropdown.png)
  <br>
- All buttons have a visual effect that brightens the text when hovered over as well as an additional ripple effect for aesthetics. The ripple is turned off for visitors who prefer reduced motion.
  <br>
  <br> ![Ripple hover effect on buttons](documentation/ripple.png)
  <br>
- All pages have a button in the bottom right corner that scrolls back to the top of the page. It only appears once you scroll down past the navigation bar, and keyboard users are taken to the top of the page with it.
  <br>
  <br> ![Scroll up button](documentation/SS12.png)
  <br>
- The testimonials carousel on the home page moves to the next testimonial every 16 seconds. Visitors can step through them with the arrow buttons or the tabs (the tabs also work with the arrow keys) and stop it with the pause button. It also pauses while the pointer or keyboard focus is on it, and starts paused for visitors who prefer reduced motion.
  <br>
  <br> ![Testimonials carousel with pause button, arrows and tabs](documentation/testimonials.png)
  <br>
- Sections fade, flip or zoom into view as you scroll. Content is never hidden for visitors without JavaScript, and the animations are turned off for visitors who prefer reduced motion.
- The gallery page has been carefully engineered to showcase flowers on all viewports, and every photo has a description for screen-reader users.
  <br>
  <br> ![Gallery segment](documentation/SS4.png)
  <br>
- The enquiries form on the contact page is integrated with formspree.io, which forwards enquiries directly to the company's email address. Each field shows a hint about what it needs, and a hidden spam trap filters out automated submissions.
  <br>
  <br> ![Enquiries form](documentation/SS7.png)
  <br>
- The contact page also features an embedded Google Maps location, providing a visual representation of the company's address for easy reference.
  <br>
  <br> ![Google maps](documentation/SS8.png)
  <br>
- **Accessibility:** a "Skip to main content" link, visible focus rings for keyboard users, descriptive alt text on every photo, one main heading per page, support for reduced motion, and the page language set to British English for screen readers.
  <br>
  <br> ![Keyboard focus ring on a testimonial arrow](documentation/focus.png)
  <br>
- **Search engines and sharing:** every page has its own title, description and canonical URL, plus a preview image and text for when it is shared on social media. A sitemap, robots.txt and structured data (the shop's address, phone number and opening hours) help search engines list the business, and a web app manifest provides home-screen icons.
- **Privacy and security:** Privacy Policy and Terms & Conditions pages. Fonts and icons are served from the site itself, so apart from the Google Map on the Contact page, pages load nothing from third parties. Security headers, including a Content-Security-Policy, are sent on both Vercel and Hostinger.
- Addresses that don't exist show a "page not found" page.

## Future features

- To enhance customer feedback and engagement, an optional reviews section can be integrated as an extension to the contact page, allowing customers to share their valuable reviews and experiences with the business.
- To streamline the ordering process, provide responsive customer support, and gather valuable feedback, the introduction of a chatbot with notifications can enhance the website's functionality. The chatbot will facilitate order placement, address customer inquiries, and enable efficient communication for an enhanced user experience.
- To facilitate communication and provide quick assistance, the addition of a live chat feature allows users to easily connect with the florist. This feature enables direct interaction, allowing customers to inquire about availability, explore delivery options, and seek answers to any other inquiries they may have.

## Technologies used

### Languages

- TypeScript
- CSS3

## Frameworks, libraries and programs used

- [Next.js](https://nextjs.org/) used as the React framework with App Router and static export for Hostinger deployment.
- [React](https://react.dev/) used as the component model for building the UI.
- [TypeScript](https://www.typescriptlang.org/) used for type-safe JavaScript throughout the codebase.
- [Font Awesome](https://fontawesome.com/) (free icons, installed from npm) used for icons. Only the icons listed in `src/lib/icons.ts` are bundled.
- [Coolors](https://coolors.co/) used to display colour palette used on the website.
- [Looka](https://looka.com/) used to create brand logo.
- [Google Fonts](https://fonts.google.com/) 'Playfair Display' and 'Roboto', self-hosted at build time with `next/font`, so visitors' browsers never contact Google.
- [Google Maps](https://www.google.co.uk/maps) used to import business location to the contact page.
- [Github](https://github.com/) used to host repository.
- [VS Code](https://code.visualstudio.com/) used to develop project and organise version control.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) used for performance review.
- [Caniuse](https://caniuse.com/) used to check compatibility of code syntax with other browsers.
- [PowerMapper](https://www.powermapper.com/) used to check compatibility of website with other browsers.
- [Am I Responsive](https://amiresponsive.co.uk/) used to display website on the most common devices.
- [Photoshop](https://www.adobe.com/uk/products/photoshop/) used to resize photos.
- [Tinypng](https://tinypng.com/) used to compress image files for better performance.
- [Block-element-modifier naming convention](https://www.geeksforgeeks.org/understanding-the-css-bem-convention/) used for naming CSS classes.
- Scroll animations (fade-in, flip-down, zoom-in-up) are built in (`src/components/ScrollAnimations.tsx`), modelled on the [AOS](https://github.com/michalsnik/aos) library the site originally used. Content is never hidden for visitors without JavaScript or with reduced motion turned on.
- [Formspree](https://formspree.io/) used in the enquiries form to provide a backend, enabling efficient routing of email enquiries directly to the business owner.
- [ChatGPT](https://chat.openai.com/) used to generate placeholder text and to verify code.
- [Pexels](https://www.pexels.com/) used to obtain the hero image on the home page.
- [The Flower Works Instagram](https://www.instagram.com/flowerworksw10/), linked from the site for more photos of the business's work.
- [Cloudconvert](https://cloudconvert.com/) used to convert images to webp format.

## Testing

### Automated tests

The site has a [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/) suite, set up the same way as Integrate Therapy's. Test files sit next to the code they cover, and `hosting.test.ts` checks `vercel.json` and `public/.htaccess`.

```bash
npm test               # watch mode
npm run test:run       # run once
npm run test:coverage  # run once with a coverage report; fails below 100%
```

The tests also act as the project's requirements: SEO metadata limits, every page in the sitemap, one `<h1>` per page inside `<main>`, images that exist and have alt text, matching security headers on Vercel and Hostinger, reduced-motion support, visible focus, and content that never stays hidden without JavaScript.

### Validating

The code is checked with:

- `npm run lint`: ESLint with Next.js's recommended rules for React, accessibility and Core Web Vitals.
- `npx tsc --noEmit`: the TypeScript type check, with `strict` and `noUncheckedIndexedAccess` turned on. `npm run build` runs it too.
- `npm run test:run`: the automated tests above.

At the completion or heavy editing of sections, I also used the following websites to check the HTML and CSS:

- [HTML validator](https://validator.w3.org/)
- [CSS validator](https://jigsaw.w3.org/css-validator/)

### Testing User Stories from (UX) section

- As a user, I want to be able to understand the business brand at a first look.
  - The hero image prominently conveys the essence of the business as a florist on the home page, while the logo effectively captures and represents the brand identity of the business. Furthermore, the name 'The Flower Works' distinctly emphasizes and signifies the nature of the business.
  - Screenshot of the home page hero image:
    <br>
    <br> ![Home page](documentation/SS1.png)

- As a user, I want to be able to see the prices of products without having to search through various pages.
  - The pricing of flowers is determined based on the specific type of order or requested service. The home page provides an overview of the pricing, while the services page offers a comprehensive breakdown of the different pricing options available.
  - Screenshot of the pricing overview on the home page:
    <br>
    <br> ![Home page price overview](documentation/SS2.png)
  - Screenshot of the full pricing breakdown on the services page:
    <br>
    <br> ![Services page pricing](documentation/SS3.png)

- As a user, I want to be able to browse through a variety of floral arrangements to see what is available to me.
  - The gallery page offers a comprehensive showcase of various floral arrangements, each accompanied by a dedicated large image for closer examination. It is important to note that while the gallery provides a rich display, it may not encompass the entirety of available options as certain flowers are subject to seasonal availability.
  - Screenshot of a part of the gallery page:
    <br>
    <br> ![Gallery segment](documentation/SS4.png)

- As a user, I want to be able to contact someone to ask specific questions and make delivery orders.
  - The contact page provides an email address, an enquiries form and a contact number along with the business' opening times for convenience.
  - Screenshot of contact card on contact page:
    <br>
    <br> ![Contact card](documentation/SS6.png)
  - Screenshot of enquiries form on contact page:
    <br>
    <br> ![Enquiries form](documentation/SS7.png)
- As a user, I want to be able to find the business location.
  - The contact page features an embedded Google Maps location that includes an image and the business address, allowing users to easily locate and navigate to our establishment.
  - Screenshot of Google Maps:
    <br>
    <br> ![Google Maps](documentation/SS8.png)

- As a user, I want to be able to navigate around the website easily.
  - In addition to the navigation links positioned at the top and bottom of every page, the website incorporates prominently labeled buttons for seamless navigation throughout the site. Furthermore, a conveniently located button in the bottom right corner allows users to effortlessly return to the top of each page.
  - Screenshot of navigation bar navigation links:
    <br>
    <br> ![Navbar nav links](documentation/SS9.png)
  - Screenshot of footer navigation links:
    <br>
    <br> ![Footer nav links](documentation/SS10.png)
  - Screenshot of some buttons:
    <br>
    <br> ![Example of buttons](documentation/SS11.png)
  - Screenshot of scroll up button:
    <br>
    <br> ![Scroll up button](documentation/SS12.png)

### Personal testing

- Samsung Galaxy S9
  - Google Chrome
  - Mozilla Firefox
  - Microsoft Edge
  - Samsung Internet
- iPhone 6
  - Safari
- iPhone SE
  - Safari
  - Google Chrome
- iPhone 12 Mini
  - Safari
- iPhone 14
  - Safari
- iPad 11" Pro
  - Safari
- Aorus 7
  - Google Chrome
  - Mozilla Firefox
  - Microsoft Edge
  - Opera
  - Brave

### Lighthouse

Lighthouse was a helpful tool for checking where the website was experiencing the most issues.

![Lighthouse report](documentation/lighthouse.png)

The results indicate that the website is of excellent quality. There are a few issues that were raised:

- High quality images can be a detriment to users with a slow connection speed and therefore need further optimisation.
- List items should be direct children of an unordered list or ordered list element for proper list structure. While this doesn't significantly impact accessibility, it is a best practice that has been kept in mind throughout development.
- The website may have some font sizes that are too small for optimal readability on mobile screens (below 12px). While the font sizes are never below 10px, a minimum of 12px is recommended for text to ensure better mobile-friendly experience and readability.

### PowerMapper

![PowerMapper report](documentation/powermapper.png)

As the results show, the website is highly compatible across all browsers.

### Bugs

#### Fixed

A code audit in December 2026 found and fixed these:

- The mobile menu stayed open after tapping a link, covering the next page.
- The hidden scroll-to-top button could still be reached with the keyboard, and focus was lost after using it.
- If the AOS animation library failed to load, the gallery and contact form stayed invisible. The animations are now built in and never hide content without JavaScript.
- Phones and tablets downloaded the full-size hero image as well as their own smaller one.
- The testimonials carousel could not be paused and was hard to use with a keyboard or screen reader.
- The email field rejected addresses longer than 40 characters.
- Bold text was faked by the browser, because only the regular font weights were loaded.
- Testing `.htaccess` on Apache in Docker showed that, on Hostinger, every page except Home would have been caught in a redirect loop, and the HTTPS redirect could also loop behind a CDN. Both are fixed and covered by tests.

#### Known limitations

- The light blue link colour (`#7daef8`) is below the WCAG AA contrast ratio for text (2.3:1 on white). It has been kept as part of the site's look.

## Deployment

The site is built with Next.js static export (`output: 'export'` in `next.config.ts`).

### Requirements

- [Node.js](https://nodejs.org/) 24 or newer. This is set in the `engines` field of `package.json`, so npm warns about older versions and Vercel builds with Node 24.

### Build

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. To work on the site locally, start the development server and open http://localhost:3000:
   ```bash
   npm run dev
   ```
3. Before deploying, check that lint and the tests pass:
   ```bash
   npm run lint
   npm run test:run
   ```
4. Generate the static output:
   ```bash
   npm run build
   ```
   This produces an `out/` directory containing flat HTML, CSS, JS, and asset files, plus `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`.

### Vercel (current preview)

The Next.js version is deployed on [Vercel](https://vercel.com/) at [the-flower-works.vercel.app](https://the-flower-works.vercel.app/).

- `vercel.json` adds the security headers (Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy). If you add a new third-party script, font, iframe or form endpoint, add its domain to the Content-Security-Policy or the browser will block it.
- Builds on Vercel add a `noindex` robots tag to every page (see `src/app/layout.tsx`), so the preview stays out of search results. Builds for any other host are indexable.

### Moving the live domain to Hostinger (not done yet)

[theflowerworks.co.uk](https://theflowerworks.co.uk) currently serves the previous static version of the site. To replace it with this version:

1. Run `npm run build`.
2. In Hostinger's **File Manager** (or over FTP), back up the current contents of `public_html`, then empty it.
3. Upload the entire contents of `out/` into `public_html`. **Include the hidden `.htaccess` file**: some FTP clients and file pickers hide files that start with a dot.

`public/.htaccess` (copied into `out/` by the build) handles what Vercel does automatically:

- **Clean URLs:** serves `about.html` for `/about`, and redirects `/about/` to `/about`.
- **HTTPS and one domain:** 301-redirects `http://` to `https://`, and `www.theflowerworks.co.uk` to `theflowerworks.co.uk`, which matches the canonical URLs set in `src/lib/site.ts`. An `http://www.` address needs only one redirect.
- **Next.js prefetch files:** maps requests such as `about/__next.about.__PAGE__.txt` to the exported `about/__next.about/__PAGE__.txt`.
- **Security headers:** the same headers as `vercel.json`, plus HSTS. If you change the Content-Security-Policy, change it in both files.
- **404 page:** missing pages show the site's own `404.html`.

#### Checks after uploading

| Open | Expected |
|---|---|
| `https://theflowerworks.co.uk/about` (and each other page) | The page loads. |
| `https://theflowerworks.co.uk/about/` | Redirects to `/about`. |
| `https://www.theflowerworks.co.uk/contact` | Redirects to `https://theflowerworks.co.uk/contact`. |
| `http://theflowerworks.co.uk/contact` and `http://www.theflowerworks.co.uk/contact` | Each redirects once, straight to `https://theflowerworks.co.uk/contact`. |
| `https://theflowerworks.co.uk/` | Loads without redirecting. If the browser says "too many redirects", rename `.htaccess` and turn on Hostinger's **Force HTTPS** setting instead. |
| `https://theflowerworks.co.uk/sitemap.xml` and `/robots.txt` | Both load. |
| `https://theflowerworks.co.uk/does-not-exist` | Shows the site's 404 page. |
| Click between pages from the navigation bar | No 404 errors in the browser's DevTools Network tab. |
| The contact page | The map shows and the form submits. |
| [securityheaders.com](https://securityheaders.com/) for the domain | Lists the Content-Security-Policy and the other headers. |

If the site shows a **500 Internal Server Error** after uploading, the server has rejected a line in `.htaccess`. Rename the file in `public_html` to turn it off, and the site will load without its rules. Hostinger's error log names the rejected line. The most likely one is `Options -Indexes -MultiViews`. Delete that line, re-enable the file, and run the checks above again.

The rules were tested on Apache 2.4 in Docker before handover: clean URLs, the HTTPS and www redirects (with no redirect loop behind a CDN), the prefetch files, the 404 page, and the headers on every response, plus every page and in-site navigation in a browser. Hostinger runs LiteSpeed, which reads the same rules, but still run the checks above after uploading.

## Credits

- Thanks to [Kevin Powell](https://www.youtube.com/@KevinPowell) and [WebDevSimplified](https://www.youtube.com/@WebDevSimplified) from YouTube for best practices in code.
- Thanks to [Programming with Mosh](https://www.youtube.com/@programmingwithmosh) from YouTube for image optimisation techniques and knowledge of useful web applications.
- Thanks to Jackie & Laura for inspiration to make this website.
- Thanks to my friends and family for thoroughly testing out my website and giving useful suggestions (especially Amy).
- Thanks to my mentor Antonio Rodriguez for the helpful direction in starting this project and all of the helpful resources provided that helped throughout.

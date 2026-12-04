# The Flower Works

![HTML](./tech/html.png) ![CSS](./tech/css.png) ![Typescript](./tech/typescript.png) ![React](./tech/react.png) ![NextJS](./tech/next.png) ![Gitpod](./tech/gitpod.png) ![Claude](./tech/claude.png) ![Vercel](./tech/vercel.png) ![Hostinger](tech/hostinger.png) ![ESLint](tech/eslint.png)

Welcome to The Flower Works README file! This has all the essential information about the florist business website.

## Introduction

The Flower Works is a renowned family-run florist specialising in exquisite floral arrangements and services. It is real business located in west London and has an online presence mainly via Instagram.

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
- As a user, I want to be able to be able to find the business location.
- As a user, I want to be able to navigate around the website easily.

### Design

Colour scheme:

![Color Swatches](documentation/colors.png)

This combination creates a visually appealing and captivating colour palette that is both vibrant and harmonious.

### Typography

- 'Playfair Display' is the font used for headings with a fallback of the font-stack 'Arial, Helvetica, sans-serif'. Playfair Display is aesthetically pleasing and easily readable. From the multiple suggestions online, this seemed like the most appropriate choice due its vintage appeal.
- 'Roboto' is the font used for the body text with a fallback of the font-stack 'Arial, Helvetica, sans-serif'. Roboto is optimised for web usage and is a popular pairing with Playfair Display. Roboto is also renowned for it versatility, visual appeal and accessibility therefore was a natural choice for the body text.

### Imagery

The images play a vital role in terms of the user experience on a florist website. They are able to captivate visitors and convey the beauty and essence of flowers in a way that words alone cannot. All images have been supplied by the business owner and are used with permission.

- The logo image is a simple but effective icon that can be reused across many other platforms representing the business brand.
- The hero image is purposely vibrant and beautiful and gives a positive association with the business.
- The image on the about page shows a view of the front of the business.
- The services images show a sample of some of the flowers offered by the business.
- The gallery has been carefully designed with images that are Photoshop-editted so that they are aligned centrally, showing the flowers clearly. This page is extremely important for customers and therefore extra effort has been put into its design so that all images are clear and of high-quality on all screen sizes.
- The contact page features an image of the business owner.

### Overview

The website is thoughtfully crafted to emanate a vibrant sense of beauty. It seamlessly combines accessibility with small yet impactful features, creating a modern, artistic and elegantly simplistic design.

## Wireframes

All Wireframes were designed for larger screens such as laptops or computers; for medium sized screens such as tablets or large phones; and for small screens down to the smallest phone display. The wireframes can be viewed here:

[Home page](https://imgur.com/gokHG2Y) / [Home page mobile](https://imgur.com/Z3PfRbB)

[About page](https://imgur.com/nih7hYC) / [About page mobile](https://imgur.com/LneqiiU)

[Services page](https://imgur.com/f8ZBskQ) / [Services page mobile](https://imgur.com/h8ZCngu)

[Gallery page](https://imgur.com/LG0Pxkk) / [Gallery page mobile](https://imgur.com/AROpZsU)

[Contact page](https://imgur.com/4oEYQZa) / [Contact page mobile](https://imgur.com/7EmRjfs)

The wireframes do not fully correspond with the end product due to multiple changes made throughout the production phase.

## Features

### Current features

- All pages are designed using Responsive Design and are fully responsive on all devices.
- Each page includes a footer with navigation links, the company logo, legal pages, and copyright information.
  <br>
  <br> ![Footer](documentation/footer.png)
  <br>
- The navigation menu collapses on smaller viewports allowing for a more compact view.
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
- All buttons have a visual effect that brightens the text when hovered over as well as an additional ripple effect for aesthetics.
  <br>
  <br> ![Ripple hover effect on buttons](documentation/ripple.png)
  <br>
- All pages have a navigation button in the bottom right corner to be able to navigate to the top of the page which only appears when scrolling down from the navigation bar.
  <br>
  <br> ![Scroll up button](documentation/SS12.png)
  <br>
- The testimonials section on the home page features interactive buttons for switching between different testimonials, accompanied by tabs that indicate the corresponding testimonial numbers.
  <br>
  <br> Testimonials tabs:
  <br>
  <br> ![Testimonials tabs](documentation/testtabs.png)
  <br>
  <br> Testimonials buttons:
  <br>
  <br> ![Testimonials button left](documentation/testbtnleft.png) ![Testimonials button right](documentation/testbtnright.png)
  <br>
- The gallery page has been carefully engineered to showcase flowers on all viewports.
  <br>
  <br> ![Gallery image hover effect](documentation/SS4.png)
  <br>
- The enquiries form on the contact page is integrated with the backend server, formspree.io. This integration facilitates efficient handling of enquiries, ensuring that they are directly forwarded to the company's designated email address.
  <br>
  <br> ![Enquiries form](documentation/SS7.png)
  <br>
- The contact page also features an embedded Google Maps location, providing a visual representation of the company's address for easy reference.
  <br>
  <br> ![Google maps](documentation/SS8.png)
  <br>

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
- [imgur](https://imgur.com/) used to host wireframe images.
- [Google Fonts](https://fonts.google.com/) 'Playfair Display' and 'Roboto', self-hosted at build time with `next/font`, so visitors' browsers never contact Google.
- [Google Maps](https://www.google.co.uk/maps) used to import business location to the contact page.
- [Github](https://github.com/) used to host repository.
- [VS Code](https://code.visualstudio.com/) used to develop project and organise version control.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) used for performance review.
- [Caniuse](https://caniuse.com/) used to check compatibility of code syntax with other browsers.
- [PowerMapper](https://www.powermapper.com/) used to check compatibility of website with other browsers.
- [Amiresposive](https://amiresponsive.co.uk/) used to display website on the most common devices.
- [Photoshop](https://www.adobe.com/uk/products/photoshop/) used to resize photos.
- [Tinypng](https://tinypng.com/) used to compress image files for better performance.
- [Block-element-modifier naming convention](https://www.geeksforgeeks.org/understanding-the-css-bem-convention/) used for naming CSS classes.
- Scroll animations (fade-in, flip-down, zoom-in-up) are built in (`src/components/ScrollAnimations.tsx`), modelled on the [AOS](https://github.com/michalsnik/aos) library the site originally used. Content is never hidden for visitors without JavaScript or with reduced motion turned on.
- [Formspree](https://formspree.io/) used in the enquiries form to provide a backend, enabling efficient routing of email enquiries directly to the business owner.
- [ChatGPT](https://chat.openai.com/) used to generate placeholder text and to verify code.
- [Unsplash](https://unsplash.com/) used to obtain placeholder pictures for the gallery and services page.
- [Pexels](https://www.pexels.com/) used to obtain placeholder pictures for the gallery and services page, and the hero image on the home page.
- [The Flower Works Instagram](https://www.instagram.com/flowerworksw10/?hl=en-gb) used with permission from business owners for placeholder images for the about and contact page.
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

At the completion or heavy editing of sections, I used the following websites to check my code for syntax errors:

- [HTML validator](https://validator.w3.org/)
- [CSS validator](https://jigsaw.w3.org/css-validator/)
- [JavaScript validator](https://esprima.org/demo/validate.html)

### Testing User Stories from (UX) section

- As a user, I want to be able to understand the business brand at a first look.
  _ The hero image prominently conveys the essence of the business as a florist on the home page, while the logo effectively captures and represents the brand identity of the business. Furthermore, the name 'The  
  Flower Works' distinctly emphasizes and signifies the nature of the business.
  _ Screenshot of the home page hero image:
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
- As a user, I want to be able to be able to find the business location.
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

Lighthouse was a helpful tool for checking where where the website was experiencing the most issues.

![Scroll up button](documentation/lighthouse.png)

The results indicate that the website is of excellent quality. There are a few issues that were raised:

- High quality images can be a detriment to users with a slow connection speed and therefore need further optimisation. Since the existing pictures are all placeholders, it is unnecessary to optimise until the real pictures are delivered.
- List items should be direct children of a unordered list or ordered list element for proper list structure. While this doesn't significantly impact accessibility, it is a best practice that has been kept in mind throughout development.
- The website may have some font sizes that are too small for optimal readability on mobile screens (below 12px). While the font sizes are never below 10px, a minimum of 12px is recommended for text to ensure better mobile-friendly experience and readability.

### PowerMapper

![PowerMapper report](documentation/powermapper.png)

As the results show, the website is highly compatible across all browsers.

### Bugs

- There are no known bugs and any that existed were promptly addressed and fixed.

## Deployment

The site is built with Next.js static export (`output: 'export'` in `next.config.ts`).

### Build

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Generate the static output:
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

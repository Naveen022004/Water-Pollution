# Water Pollution Awareness Website

CleanWaterNow is a static educational website about water pollution. It introduces the issue and explains its causes, sources, pollutant types, effects, and prevention or mitigation approaches. The project is presented as a CHE110 water-pollution awareness project.

## Project overview

Water pollution occurs when harmful substances or waste contaminate rivers, lakes, oceans, groundwater, or other water bodies. The website organizes introductory information into several pages so visitors can explore the topic and learn about ways to protect water resources.

**Project type:** Static front-end website  
**Primary technologies:** HTML, CSS, and a small JavaScript file  
**Backend:** No application backend is included in the repository.

## Website content

The current website source includes these pages:

| Page | Content |
|---|---|
| Home (`index.html`) | Introduction to water pollution, an image gallery layout, pollution categories, and prevention/mitigation topics |
| About (`about.html`) | Explanation of water pollution, the importance of clean water, and reasons for addressing pollution |
| Content (`content.html`) | Causes and sources of water pollution, pollutant types, and their effects |
| Contact Us (`contact.html`) | An embedded Google Forms contact form |

The material discusses natural and human-related sources, including erosion, sewage, industrial discharge, agricultural runoff, and household activities. It also describes chemical, physical, and biological pollution and possible impacts on aquatic ecosystems and human health.

## Technology stack

- **HTML5** — page structure and educational content.
- **CSS3** — page styling, layouts, navigation, and image presentation.
- **JavaScript** — a small script file referenced by the pages.
- **Google Forms** — externally hosted form embedded in the contact page.

There is no package manifest, build system, server-side application, or framework dependency in the inspected website source.

## Repository structure

The original website files are kept in a nested directory. The root `index.html` redirects visitors to the nested website entry page, which is also the intended GitHub Pages entry point.

```text
Water-Pollution/
├── index.html                         # Root redirect to the website
├── README.md
├── .nojekyll
└── WaterPollutionWebsite-main/
    └── WaterPollutionWebsite-main/
        ├── index.html                 # Main website home page
        ├── about.html
        ├── content.html
        ├── contact.html
        ├── style.css
        ├── about.css
        ├── content.css
        ├── contact.css
        ├── slider.js
        └── img/                       # Website image and media assets
```

The `img/` directory contains the image assets referenced by the HTML pages, including JPG, PNG, WebP, GIF, and AVIF files, as well as a video file. Keep this directory beside the HTML and CSS files: the pages reference images using relative paths such as `img/s1.jpg`.

## Run locally

No installation or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Naveen022004/Water-Pollution.git
   cd Water-Pollution
   ```

2. Open the main website file in a browser:

   ```text
   WaterPollutionWebsite-main/WaterPollutionWebsite-main/index.html
   ```

   You can also open the root `index.html`; it redirects to the nested website page when served from a web server or supported browser context.

3. Navigate using the Home, About, Content, and Contact Us links.

For a more representative local preview, run a simple static server from the repository root:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). The root redirect should open the nested website.

## GitHub Pages

GitHub Pages is enabled for this repository, and the root entry page redirects to the nested website directory.

- **Repository:** [Naveen022004/Water-Pollution](https://github.com/Naveen022004/Water-Pollution)
- **GitHub Pages settings:** [Repository Pages settings](https://github.com/Naveen022004/Water-Pollution/settings/pages)
- **Expected project URL:** [https://naveen022004.github.io/Water-Pollution/](https://naveen022004.github.io/Water-Pollution/)

The live URL could not be independently loaded during this README update, so its current published availability is **not verified**. Check the Pages settings and open the URL in a browser to confirm the latest deployment.

## Screenshots

No verified browser screenshots of the running website are currently documented. The repository contains content images used inside the website; these should not be presented as interface screenshots. Add genuine desktop and mobile browser captures here when available.

## Current limitations and follow-up work

The README describes the source currently committed; it does not imply that every visual or interactive element has been tested in a browser.

- The home page contains slideshow controls and references `slider.js`, but the committed script does not define the `plusSlides()` and `currentSlide()` functions referenced by the gallery markup. The gallery interaction therefore needs implementation and testing.
- The current `slider.js` expects an element with ID `contactForm`; the contact page instead embeds a Google Form in an iframe. This mismatch should be reviewed to avoid a JavaScript error.
- The contact form depends on an external Google Forms URL and therefore requires network access.
- The pages use several older layout patterns and should be checked for mobile responsiveness, keyboard accessibility, semantic HTML, and image alternative text.
- Add references for factual environmental claims if the website is used as an academic information source.
- Verify the deployed GitHub Pages URL and add genuine screenshots after testing.

## Author

**Naveen Sindhu** · [GitHub](https://github.com/Naveen022004)

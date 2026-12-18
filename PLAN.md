# Amit Raj • Portfolio plan

## Architecture decided before implementation

Use one static document at the repository root. The first render contains all six chapters, their links and the project summaries. CSS handles the layout and typography. A deferred script progressively enhances navigation, native dialogs and clipboard feedback. A static host can serve these files directly over HTTPS. Local development uses a static server at the repository root. Relative asset paths support a GitHub Pages subdirectory. No runtime packages, tracking, backend or build step.

- index.html owns the content, source links, accessible headings and metadata. Home, Story, Projects, Skills, Achievements and Contact use permanent fragment links. Let people scroll normally, jump from the header or choose a chapter. The mobile menu uses the same destinations.
- styles.css owns typography, spacing, responsive art direction, paper and ink treatments, focus indicators and motion preferences. Maintain a readable layout at 320 CSS pixels and above.
- script.js owns small interactions. Use native controls, retain keyboard access, support browser history and restore focus when dismissing menus. All résumé and project links should remain usable with scripting disabled.
- assets/ contains locally hosted WebP illustrations, fonts and licenses, the site emblem and two résumé PDFs. No network font or image dependencies. The plan and source sit together in the checkout.
- Use one original composition of static Demon Slayer artwork at sunset. Pair ivory and vermilion brush lettering with the illustration's highlights and a near-black backdrop. Keep the character still. Draw a flame crest around the name, split the screen on a sword stroke and use restrained chapter reveals with reduced-motion support. No compulsory intro, background audio or scroll interception.
- Keep critical loading small. Aim for less than 500 KB for the hero image, below 10 KB for uncompressed JavaScript and below 1 MB for the initial page excluding PDFs. Prioritize the hero, defer later images, reserve their dimensions and load PDFs on request.

## Content decisions

Lead with the payment agent's eight checks. Give RevoX, AskNeura and OncoScan a problem, technical choice, evidence and source link each. Preserve held-out test context on model results. Explain education, Azure credentials, programming contests and Amazon ML Summer School selection separately. Keep direct email and profile links. Use the original backend and ML PDFs as separate choices. Both include the supplied phone number. The résumés disagree about OncoScan's date, so omit the date from the web copy.

## Progress

- [x] Clone Amit4529/Portfolio- into E:\Codex\Portfolio- and check the empty main branch.
- [x] Review both supplied résumés and embedded links, compare the three design references and record the architecture.
- [x] Produce static key art, supporting illustrations and local type.
- [x] Write the six chapters, project details, résumé selector and contact options.
- [x] Implement adaptive layouts, keyboard controls and lightweight motion.
- [x] Check desktop and mobile rendering, anchors, links, dialogs, reduced motion and asset budgets.
- [x] Record the verified result and any remaining assumptions here.

## Motion pass

- [x] Draw an inline flame ring around Amit Raj, sweep a diagonal blade of light through the crest, scatter sparks and part the two dark panels. The home text appears as the panels open.
- [x] Skip the opening on pointer, keyboard or scroll input and for direct chapter links. Avoid replay on browser history traversal.
- [x] Reveal headings as they enter the viewport and stagger the project cards and lists once. Animate the current navigation underline and project detail controls.
- [x] Inspect nine opening frames on desktop and phone. Test skipping, direct project entry, natural completion, navigation, reduced motion and the JavaScript-free fallback in Chrome. No additional runtime packages or external requests.

## Local handoff

Open index.html directly in a browser. For HTTP testing, serve this directory using a static server such as "npx serve ." from the repository root. Editing the HTML is sufficient to update a project. Keep the PDF filenames stable when replacing either résumé.

Chrome checks covered 11 viewport sizes from 320 to 1920 pixels wide, including 390 × 844 and 1440 × 900. No horizontal overflow was detected. Verified all section destinations, Escape and focus return for the chapter dialog, the mobile menu, project disclosures, email copying, both PDF responses, reduced motion and basic access without JavaScript. Verified the three source repositories and two demo landing pages returned HTTP 200. Remote demo inference and third-party account sign-ins were outside the local tests.

The desktop hero is 281,728 bytes and mobile hero is 143,090 bytes. The script is 4,707 bytes. The opening runs for 1.7 seconds. The character is a still image. All animation honors reduced motion. Combined site assets stay below 1 MB for either viewport excluding résumé downloads.

### Remaining decisions

- [ ] Confirm the correct OncoScan date before adding a project timeline.
- [ ] Publish only after Amit requests a push. The current delivery is a local Git commit. Both linked PDFs contain the supplied phone number.

## Artwork record

Generated with the built-in ImageGen tool. Encoded for static delivery as WebP. All paths are relative to E:\Codex\Portfolio-.

### assets/dusk.webp and assets/dusk-mobile.webp

Ultra-wide panoramic 2.15:1 landscape still illustration, edge-to-edge polished Japanese anime key visual for Demon Slayer. NO text, lettering, logo, interface or borders. Breathtaking hand painted anime background paired with precise dark ink linework and clean cel-shading on a large and unmistakable Tanjiro Kamado from Demon Slayer. He is alone in the RIGHT THIRD, face centered at x=72%, y=29%, all of his wind-swept burgundy black hair inside frame with space above, forehead scar, hanafuda earrings, expressive intense deep burgundy eyes, calm determined, turned over his shoulder in three-quarter view facing LEFT towards viewer. Heroic close medium shot from hip up, large main character, deep black uniform, iconic turquoise green and black large checkerboard haori rippling to right edge, his katana held low with a glint of blade reaching toward bottom left. A gold rim of light picking out hair and haori. The right two thirds show a detailed, beautiful Taisho-era Japanese mountainside village at fiery vermilion sunset, glowing lanterns and roofs and distant multi-tier pagoda silhouetted against a rich persimmon and crimson sky with a large bright pale gold setting sun just to LEFT of his head at x=57%. Moody layered mountains, painterly clouds, a few red maple leaves tumbling in the breeze, rich dark indigo shadows, cinematic lighting. On the FAR LEFT, a dark foreground shadowed wooden gate and dark trees framing the vista provide very dark ink-black navy quiet negative space across left 38 percent of the frame for later typography. Transition organically from black shadows at left into brilliant landscape at right, no divider or solid panel. Rich highly finished anime movie poster. No words, no kanji, no watermark, no extra characters. Wide landscape format.

### assets/mountain.webp

A widescreen landscape illustration of a traditional Japanese mountain village in the world of Demon Slayer, hand-painted background art for a high budget anime film. Twilight, lightly textured cel-shaded detail, dusky painterly blue mountain ranges with mist, an exquisite red Japanese pagoda with illuminated windows in the LEFT THIRD framed by hanging purple wisteria racemes, a warm coral sky with a glowing golden sun low behind a distant ridge, stone steps and little glowing Japanese lanterns among cedar trees leading up to the pagoda. On the right half of the picture a dark mountain forest silhouette and shadows. Vivid tangerine and red lighting contrasts with deep indigo shadows. Striking composition, rich layered atmospheric perspective, fine linework. No people, no lettering, no icons, no border, no text or watermarks. Ultrawide 2:1 wallpaper.

### assets/revox.webp, assets/askneura.webp and assets/oncoscan.webp

A collection of THREE edge to edge landscape Japanese anime film stills stacked vertically in a SINGLE portrait sheet, 9:16 format. Each occupies EXACTLY one third of height with no gutter. All three equal rectangular panels are wide landscape, separated only by a hard cut. No words or writing anywhere, no borders. Three striking atmospheric closeup still lifes in the world of Demon Slayer, Taisho Japan. Premium hand painted Japanese anime cel animation background art, highly detailed, rich saturated colors with strong contrast, glints of light in shadow. Objects are centered. TOP THIRD: a dramatic close up of a meticulously painted traditional black Japanese rotary telephone on dark lacquered wood with scattered old coins, hot red and orange lanterns glowing in background, crimson highlights in shadows. MIDDLE THIRD: a beautiful open antique book spreading pages in warm gold light with tall book stacks, loose sheets of ivory paper blowing in the air, shafts of turquoise sunlight inside dark teal Japanese library. BOTTOM THIRD: dramatic closeup of a vintage brass and black laboratory microscope, in a shadowy Japanese apothecary with luminous purple wisteria blossoms and violet glowing glass vials, soft light from a shoji screen. Three SEPARATE images, no overlap, no split within each image, no human figures, NO text or typography.

### assets/kit.webp

A carefully composed wide 2:1 landscape rectangular Japanese anime still life from the world of Demon Slayer. A striking immaculate white kitsune fox mask with small pointed ears, graphic red flame markings around the dark eyes and a vivid red braided tassel lies face up turned slightly, on folded deep teal-green and black checkered haori fabric beside the wrapped hilt and round black guard of a katana sword. A few red Japanese maple leaves. Warm golden sliver of sunset light from upper left slices across the white porcelain, dark midnight indigo shadows, richly detailed painted cloth folds, crisp black outline, beautiful traditional cel-shaded anime film art, cinematic tight macro framing. Mask centered, filling most of middle of image. Edges in deep shadow. No text, borders, letters, no people, no watermark.

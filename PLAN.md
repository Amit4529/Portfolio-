# Amit Raj • Portfolio plan

## Architecture decided before implementation

Use one static document at the repository root. The first render contains all seven chapters, their links and the project summaries. CSS handles the layout and typography. Two deferred scripts add optional interactions, sound and ambient effects. A static host can serve these files directly over HTTPS. Local development uses a static server at the repository root. Relative asset paths support a GitHub Pages subdirectory. No runtime packages, tracking, backend or build step.

- index.html owns the content, source links, accessible headings and metadata. Home, Projects, Open source, Story, Skills, Achievements and Contact use permanent fragment links. The header provides direct links to Work, About, Contact and Open Source, followed by a direct link to the résumé PDF. About links to Skills and Achievements.
- styles.css owns typography, spacing, responsive art direction, brush lettering and illustrations, focus indicators and motion preferences. Maintain a readable layout at 320 CSS pixels and above.
- script.js handles the entrance, opening cue, scene choice, section links, project gallery and reader. scenery.js adds light and particles over the artwork. Use native controls, retain keyboard access and restore focus on dismissal. All résumé and project links should remain usable with scripting disabled.
- assets/ contains locally hosted WebP illustrations, fonts and licenses, the site emblem, a short original MP3 and a single résumé PDF. No network font or image dependencies. The plan and source sit together in the checkout.
- Set the name on the left and the illustration to the right. On narrow phones the name sits below the main subject. A hanafuda emblem links home. The two breathing styles use separate still illustrations and individual phone compositions. Use Permanent Marker for all headings and the opening seal, with Onest for reading. The Sun palette pairs cream and vermilion. Water uses the same cream with a blue accent. The optional opening starts from a visitor gesture and the music stops with the reveal. Section links ease into position. Direct scrolling stays native.
- Keep critical loading small. Keep the hero under 500 KB and measure the scripts and initial load after each change. Prioritize the hero, defer later images, reserve their dimensions and load the PDF on request.

## Content decisions

Open with the question of when an AI agent should call in a person. Explain the eight checks in RevoX. Give each project a concrete problem, technical notes and a repository link. Keep team prototypes distinct from personal contributions. Preserve held-out test context on model results. Explain education, Azure credentials, programming contests and Amazon ML Summer School selection separately. Keep direct email and profile links. Use the supplied one-page résumé unchanged. It includes the phone number and academic details. Keep the About copy focused on engineering interests, with no grades or named projects.

## Progress

- [x] Clone Amit4529/Portfolio- into E:\Codex\Portfolio- and check the empty main branch.
- [x] Review both supplied résumés and embedded links, compare the three design references and record the architecture.
- [x] Produce static key art, supporting illustrations and local type.
- [x] Write the seven chapters, project details, résumé link and contact options.
- [x] Implement adaptive layouts, keyboard controls and lightweight motion.
- [x] Check desktop and mobile rendering, anchors, links, dialogs, reduced motion and asset budgets.
- [x] Record the verified result and any remaining assumptions here.

## Motion pass

- [x] Draw an inline fire and water crest around Amit Raj, sweep a diagonal blade of light through the crest, scatter sparks and part the two dark panels. The home text appears as the panels open.
- [x] Skip the opening on pointer, keyboard or scroll input and for direct chapter links. Avoid replay on browser history traversal.
- [x] Reveal headings as they enter the viewport. Stagger list rows once. Add short bursts of embers or droplets, a ring around the selected breathing style and a sliding project gallery on wide screens. Keep all character art still.
- [x] Honor reduced motion throughout. Use native details for technical notes without scripting.

## First redesign

- [x] Review the [breathing techniques](https://demonslayer-anime.com/mugentrainarc/character/?chara=01), [Swordsmith Village](https://demonslayer-anime.com/sva/character/), [Hashira Training](https://demonslayer-anime.com/hta/introduction/) and [Kasugai crows](https://demonslayer-anime.com/infinitycastle/character/) in the official anime guides.
- [x] Replace the left-hand introduction and separate portrait with a centered poster. Load Sun first, then decode Water when requested. Preserve the current illustration until the new one is ready.
- [x] Move projects directly below the cover. Let readers open one illustrated report at a time and expand its technical notes. Keep an inline grid as the fallback when scripts are disabled. Direct links include #revox, #askneura and #oncoscan.
- [x] Give the About chapter a circular landscape and a paper background. Group skills in The forge, achievements in Training arc and contact under Send a crow. Keep clear navigation labels for people unfamiliar with the story.
- [x] Check narrow and landscape phones, tablets and ultrawide screens. Capture both styles and the full page. Commit locally.

## Brush lettering and chapter redesign

- [x] Match the screenshot using the same local Permanent Marker font, two lines, a slight angle, cream #fff1d9 and vermilion #ff5937. Keep the hero art, change its framing and use a subtle checkered texture.
- [x] Give each of the five skill groups a separate illustration and an inline SVG icon. Make every tool readable without a click. On small screens turn the five columns into a single stack.
- [x] Replace the training section with the split boulder, the 700+ milestone, three linked contest profiles, four highlights and both linked Microsoft credentials.
- [x] Draw the opening crest in two colors. Stagger the two name strokes, deal the skill panels in sequence, track the pointer for a highlight and flash a glint along the boulder. Show reading progress under navigation on browsers that support scroll timelines.
- [x] Verify layout, scene selection, the motion sequence, keyboard behavior, PDF requests and reduced motion. Keep the checkout local.

## Selected work and open source

- [x] Feature RevoX and AskNeura first, then OncoScan, [DrishtiSetu](https://github.com/Amit4529/Drishti-Setu) and [GrieVeda](https://github.com/Amit4529/GrieVeda). Credit DrishtiSetu as a team prototype.
- [x] Show five illustrated covers with project types, technologies and direct links. Keep a stable fragment for each visible project. Use a native dialog with previous and next buttons, arrow keys, Escape and focus return. With scripting disabled, each card has an inline disclosure.
- [x] Add an Open source chapter under #open-source, linked from the gallery and header. Link directly to [ListenBrainz #4091](https://github.com/metabrainz/listenbrainz-server/pull/4091) and [DevTrack #4093](https://github.com/Priyanshu-byte-coder/devtrack/pull/4093). Confirm the author and merge dates against GitHub.
- [x] Verify code and demo links, signed-out access to the public pull request search, reader controls, keyboard behavior, reduced motion and phone layouts.
- [x] Keep the changes local.

The two entries and their count are a snapshot of public external merges by Amit4529 on December 18, 2026. Update both together when adding another contribution. The link to all merged contributions opens a live GitHub search. The site makes no GitHub API calls.

## Ambient motion, header and intro audio

- [x] Retain the original WebP files. Overlay soft light, sparks, glints, petals and reflected light. Match artwork positions to each crop on resize.
- [x] Pause the effects outside the viewport, behind the project dialog and on hidden tabs. Provide a pause control beside the scene buttons. Honor reduced motion and allow the controls to work without sound.
- [x] Replace the chapter menu with direct navigation at all sizes. Move Open Source beside Contact and link the résumé from the final button.
- [x] Add the original cue First Light in assets/first-light.mp3. The cue uses synthesized plucked strings, drums, breath and chime, mixed into a stereo MP3 of about 1.65 seconds. No audio library or external media service runs in the browser.
- [x] Stop the cue on pointer, key or scroll input, page hide and reduced motion. Deep links and history traversal skip the intro.

## Visitor entrance, project order and scrolling

- [x] Use the existing moonlit bridge and the fire and water crest at the entrance. A native dialog keeps keyboard focus on the entrance until the visitor chooses to enter or presses Escape. Reuse the existing sound and WebP files.
- [x] Default intro sound to on. Start it only when Enter portfolio is activated. A visitor can switch the sound off before entering. Retire the replay control. Keep the 1.7-second reveal usable even if audio fails. A visitor who prefers reduced motion or has disabled JavaScript goes straight to the page.
- [x] Place the projects in this order in the HTML, cover numbers and project reader. 01 RevoX, 02 AskNeura, 03 OncoScan, 04 DrishtiSetu, 05 GrieVeda. Keep MultiLingo’s WebP for possible later use.
- [x] Ease section jumps according to distance, up to 980 ms. Keep the address bar, browser history and focus in sync. Cancel on fresh input. Leave wheel and touch response to the browser.
- [x] Verify the entrance on short landscape, mobile, tablet and desktop screens. Test keyboard entry, touch, mute, Escape, no audio before entry, early cancellation, fragment navigation, Back, reduced motion and the five-project reader in Chrome.

## Scrollable Selected work

- [x] Retain the artwork and order. Give every cover the same width. Show three at a time on desktop, two on tablets and one on phones. Keep notes, source and demo links visible.
- [x] Support horizontal swipes, trackpads, mouse dragging and the previous and next buttons. Keep vertical page scrolling native. Arrow keys, Home and End move between projects when a project control has focus.
- [x] Number the cards automatically. Display the visible range and a katana progress indicator that follows it. Match the Sun and Water colors. Respect reduced motion.
- [x] Check the five cards, their links and the reader on desktop and phone layouts. Test a temporary sixth project in the browser, including its number, next button and wrap back to RevoX.

### Adding a project

1. Place a new cover in `assets/`. Copy one complete `<article class="project">` inside `.gallery` in `index.html`. Its position in the document sets its order.
2. Give the article a unique ID. Update the heading ID and matching `aria-labelledby`, the name, image path, category icon, type, technology list, problem, three flow steps, technical explanation and links. Update the accessible labels on the notes, repository and demo. Drop the demo link if unavailable.
3. Keep the empty `.issue` span. CSS numbers the gallery. The reader, navigation and progress indicator use the same article list. No changes to the layout or scripts are needed.
4. Reload the page, check the new fragment link and open the project notes.

## Résumé, About and gallery refinement

- [x] Replace the résumé selector with one direct PDF link. Verify the served file byte for byte against the supplied résumé. Remove the two older copies from the site.
- [x] Rewrite About around reliable backend services and ML decisions. Keep the course and university, drop the CGPA and remove references to specific projects.
- [x] Keep five skill groups. Add JavaScript, retrieval, vector search, Claude Code and Codex. Keep the existing Algorithms panel.
- [x] Replace long card summaries with a project type, a small icon and three technologies. Add a problem, a three-step diagram and an implementation detail to each project. Cross-check against the résumé and repository sources, including the Flask classifier in GrieVeda.
- [x] Measure drag release before and after the fix. Keep snapping disabled throughout the glide, then restore native scrolling. The katana tracks the current position. Keep trackpad and touch input native and respect reduced motion.
- [x] Add short highlights to navigation links and reveal the diagram connectors in order. Keep the opening, illustrations and two theme options.
- [x] Verify the 18 viewport sizes, small phone layouts, project dialogs, keyboard navigation, drag, touch and a temporary sixth card in Chrome.

## Local handoff

Open index.html directly in a browser. For HTTP testing, serve this directory using a static server such as "npx serve ." from the repository root. Editing the HTML is sufficient to update a project. Keep the PDF at `assets/Amit-Raj.pdf` when replacing the résumé.

Interaction checks in headless Chrome covered 18 emulated viewport sizes from 320 to 2560 pixels wide, including 390 × 844 and 1440 × 900. No horizontal overflow was detected. Tested opening completion and skipping, section navigation, the project reader, theme changes, Escape and focus return, reduced motion, the single résumé PDF and access without JavaScript. The email test intercepted the clipboard write to verify the address. The previous link check covered all five featured repositories, both featured demo pages and two pull requests. They returned HTTP 200 at the time. No live inference, sign-ins or physical device testing in this pass.

The Sun scene is 278,216 bytes on desktop and 165,642 bytes on phones. The optional Water scene is 370,152 bytes on desktop and 181,130 bytes on phones. The main script is about 17 KB and scenery.js is about 6.4 KB. The MP3 is 26,331 bytes. A 1440 × 900 Chrome run requested about 1.05 MB of resource bodies including the HTML. The optional Water illustration loads on demand.

### Remaining decisions

- [ ] Confirm the correct OncoScan date before adding a project timeline.
- [ ] Publish only after Amit requests a push. The current delivery is a local Git commit. The linked PDF contains the supplied phone number.

## Artwork record

Generated with the built-in ImageGen tool. Encoded for static delivery as WebP. All paths are relative to E:\Codex\Portfolio-.

### assets/drishtisetu.webp, assets/grieveda.webp and assets/multilingo.webp

Create a sheet of THREE independent, exceptionally beautiful Japanese 2D anime movie stills in the Taisho era world of Demon Slayer. This is for art assets, no typography whatsoever. Stack exactly 3 landscape rectangular scenes vertically on a 9:16 portrait canvas with three horizontal rows. Each full-bleed panel fills exactly 1/3 of total height and all 100% of width, hard straight cuts at y=33.33% and y=66.66%, no gutters. Each is a detailed, lush anime cinematic still life, crisp black ink outlines and beautiful cel shaded render on the objects, strong tonal contrast, layered hand painted backgrounds, exquisite dramatic light and rim lighting, intense saturated colors among dark shadows. Focus is in the center of each panel. No people, no symbols, no legible writing, no type, NO TEXT OR GRAPHICS.
TOP THIRD: extreme close-up of an antique Japanese black and brass optical camera on a dark wooden table. A massive, magnificent glass camera lens pointing towards the viewer, the focal point, like a shining iris with a delicate vivid glowing orange-red retinal map inside the glass, thin luminous organic branching blood vessels and amber flecks, engraved brass details on the lens, shiny turquoise rim light. Behind it, a rural Japanese clinic with dark teal shoji screens and hazy sunbeams, vivid orange maple leaves. The camera is the hero of the shot. Powerful contrast and brilliant radiant vermilion amber and teal-blue tones.
MIDDLE THIRD: a crumpled vintage ink town street map unfurled on a wood planning table, a brilliant red pushpin with a lacquered crimson spherical head pinpointing a spot on the map in the foreground, with a strand of red thread tying it to two further red pins. An old brass pocket compass beside the map; blurred emerald Japanese traditional village sloping roofs and brilliant sunlit trees visible through the opening of a wooden house behind. Rich deep emerald green with warm gold highlights. NO labels or writing.
BOTTOM THIRD: striking still life of an elegant antique brass gramophone with magnificent flared golden horn and black vinyl record in a midnight blue Japanese music room. Luminous ice blue lines of sound emerging from horn like curling ribbon of blue breath, tiny gold glowing particles. Beautiful cool blue nighttime moonlight streaming through decorative lattice window, cherry blossoms in distance. Vivid ultramarine blue and brass gold. No type, no words, no panel borders. Three equally tall horizontal images only.

### assets/bridge.webp

A breathtaking ultrawide 2.45:1 cinematic Taisho Japan night landscape in the style of a high-end Japanese shonen anime movie background, intricately inked, detailed atmospheric hand painting, dark dramatic chiaroscuro. A bright VERMILION arched Japanese footbridge with two glowing amber hanging lanterns leading across mirror-like deep indigo mountain water toward a small traditional hillside village nestled in the trees, blue night mist, distant pine covered mountains, hanging violet wisteria blossoms framing the far left like a curtain. Fine silver moonlight, luminous lilac sky reflected on small ripples in the river. Main point of focus is the bridge with railings and the glowing lanterns fully contained in the LEFT 42% at x=26%, y=61%. A large bright ivory moon rising behind the mountains in upper LEFT quadrant at x=25%. A separate very dark silhouette of thick cedar trees covers the entire right 55 percent of frame in deep nearly black shadow with few details, suitable for adding copy LATER. Softly vignetted edges. Feel of visual kinship, connecting two sides. No people, no characters. Pure edge to edge landscape, absolutely no text, symbols, logos, borders or watermarks.

### assets/flame.webp, assets/wave.webp, assets/butterfly.webp, assets/thunder.webp, assets/wind.webp

One original illustration sheet was cut into the five skill images. The prompt was

Generate an ultrawide 2.5:1 asset sheet of FIVE adjacent, EQUAL WIDTH borderless anime illustrations. These will be cut into 5 separate vertical images. Fill the entire canvas, each illustration is precisely 20% of total width and 100% height. Straight vertical cuts at 20%, 40%, 60% and 80%. NO borders, no dividers, NO words, no lettering or calligraphy, no numbers, no characters or people, no watermark, no frame. Each different scene is a premium, dramatic, very detailed Japanese Demon Slayer style anime illustration with energetic ink contours, intricate etched ukiyo-e lines, rich saturated color and deep black shadows, glowing anime cel highlights. Very dark near-black background within each panel. Keep each focal point in center at 46% height. No scene crossing from one strip into another. From left to right:
1. Only left 20 percent: An exquisite black nichirin katana sword with a scarlet orange fiery flame shaped tsuba guard in closeup, diagonally from upper left black wrapped hilt to bottom right blade, curling flames tossing off red sparks on black. Bright orange RED.
2. Second 20 percent: brilliant cerulean and turquoise BLUE cresting Water Breathing waves curling in a circle, white foam claws, tiny pale moon, navy black sky.
3. Middle 20 percent: one very luminous glowing VIOLET butterfly with intricate black and lavender wing tips open wide, hanging purple wisteria, sparkling purple dust in dark night.
4. Fourth 20 percent: A black Japanese pagoda silhouetted amidst luminous streaks of jagged GOLD LIGHTNING and storm clouds in a midnight amber sky, gold sparks.
5. Far right 20 percent: beautiful forest GREEN and emerald whirl of sharp wind scythes and flying bamboo leaves on black background in a bamboo grove at night. Strong jade green highlights.
Vibrant contrasting colors, exquisite ink lineart, clean composition, full bleed. Five distinct beautiful artworks side by side. All five equally wide.

### assets/boulder.webp

Wide 2.3:1 landscape anime background still. Inspired by the split boulder at Sagiri Mountain in Demon Slayer. Art only, no letters, text, writing, watermark, interface, no people or animals. Quiet majesty. A huge round weathered gray boulder split cleanly into two perfectly matching halves by a single razor-straight nearly vertical sword cut with an extremely narrow brilliant golden sliver of dawn light shining through. The split rock is encircled by a traditional shimenawa straw rope with white zigzag paper streamers. Moss and scattered scarlet maple leaves. It sits on the RIGHT third of the frame, CENTER of boulder precisely at x=74%, y=49%, entire boulder about 35 percent of image width. Deep Japanese cedar forest with spectacular rich deep teal blue mist, warm shafts of early amber sunlight cast down behind the rock and illuminating orange red autumn maple leaves at the top right and red leaves in the foreground. Almost black dark tree trunks on the left half, dark shadowy vignette, make the left 45% rest in very deep near-black midnight blue shadow with very little detail for future copy. A few embers of red leaves. Right side has vivid teal and vermilion color. Style of exquisite Japanese hand-drawn 2D anime background painting, dramatic high-end key visual for a Japanese animated film, crisp inked cel shading and atmospheric layers of glowing mist and high detail. Wide cinematic composition, low view from ground. No humans or characters, no mounted swords. Do not include any writing.

### assets/sun.webp

Generate a striking, premium widescreen 16:9 Japanese 2D anime movie poster illustration, landscape 1920x1080. PURE ART absolutely no title no words no kanji no logos no border no writing anywhere, no graphics, no UI. A dramatic SYMMETRICAL centered composition, like an iconic epic movie one sheet. Tanjiro Kamado from Demon Slayer stands on a black rocky outcrop viewed from the BACK, with recognizable messy burgundy spiky hair, hanafuda earring, dark uniform, and a beautifully drawn large billowing black and rich emerald-green checkerboard haori spreading out to the right in the wind, katana in right hand extending diagonally down and right, looking forward into a spectacular Japanese mountain landscape. Medium-long shot, from the thighs up, top of his hair at 16% of frame height, head at exactly horizontal center x=50%, shoulders at 35%, cloak clearly visible above midline. His silhouette backlit by a HUGE ivory luminous warm sun halo directly behind his head, vermilion red and flame orange skies breaking through dramatic rolling near-black crimson clouds. A beautiful traditional Japanese pagoda silhouette on the left and a cluster of Japanese village lights on the far right amongst layered mist and mountains. A few tiny black crows flying. Rich saturated warm lighting. Dark atmospheric, inked, sweeping, hand drawn red and molten amber anime-style Japanese calligraphic waves of fire curl in from the bottom left and right EDGES of the frame, like bold curving ink and paint with cutouts, creating a dynamic curved perimeter, sparks and glowing embers. Keep bottom center 40 percent of frame subdued, very dark, black, shadowed for future title overlay, with the dark lower half of his body fading into shadows. All focal details sun, head, shoulders, sky in UPPER HALF. Top corners dark. Dramatic composition empty foreground. Very fine hand inked linework, painterly clouds, saturated crimson, amber, teal-green and blue black contrast, authentic detailed high quality anime feature film still, bold cel shading and thick ink outline, richly detailed theatrical lighting, sharp and exquisite, a masterwork. No photographic realism, no text or graphic symbols. No extra people. No hat. No wooden box.

### assets/sun-mobile.webp

Create a 9:16 VERTICAL smartphone poster edition of the supplied fire sunset illustration. Preserve the exact scene, color, iconic checkerboard haori of Tanjiro, the same dramatic sky, the characters' back view and the style of the original. Recompose it to work at portrait aspect ratio. Emphasize the large glowing sun behind his head, red mountains and a pagoda, with lavish flame curls along both vertical edges. Head centered at x=50%, y=24%, leave 12-14% sky above his hair, shoulders at 33%, green haori above half height, dark trousers blending into rich very dark shadow fills the lower half. The center lower half must be almost solid black including behind where future typography may go, maintaining just a sliver of the flame details on the very edges. High detail Japanese hand painted 2D anime feature film still. Full bleed portrait, absolutely NO text, logo or kanji, no added people, no frame or UI.

### assets/water.webp

Widescreen landscape 16:9 2D anime movie key visual illustration, pure art only, NO text or words or logo or kanji, no border no graphic design. Stunning atmospheric midnight blue Japanese 2d anime movie artwork. Centered perfectly symmetrical composition. Tanjiro Kamado from Demon Slayer with iconic spiky burgundy hair, hanafuda earrings and his emerald green and black checkerboard haori, stands viewed from directly behind, looking forward over a misty dark blue mountain lake in Japan, a katana held low. From thighs up. His hair begins at 16 percent from top, back of head at x=50% y=25% and shoulders at 35% height. A huge radiant silver full moon directly behind his head lights his silhouette. Billowing sleeves in the wind. Breathtaking dark sapphire sky with clouds and framed by purple wisteria hanging blossoms, a tall pagoda on the far right and tranquil waterfalls on the left. Most importantly two dramatic hand-drawn, stylized, beautifully curved Japanese woodcut ocean waves, stylized Water Breathing splashes with bold white crest foam and vivid cyan and royal blue cel-shading and black ink outline like ukiyo-e print. They CURL UP from both outer edges halfway to the top left and right, frame him dramatically. Dark lower center foreground for future title overlay: his lower body fades into deep black shadow. Focal points all in upper half. Absolutely striking, lushly painted atmospheric scenery, crisp intricate cel shaded ink linework anime film still, cool tones like blue hour, blue rim lighting, some glints of gold from the lanterns. No one else, no wooden box, no hat. NO lettering whatsoever.

### assets/water-mobile.webp

Create a 9:16 VERTICAL smartphone poster edition of the supplied moonlit waves illustration. Preserve the exact scene, color, iconic checkerboard haori of Tanjiro, the same dramatic sky, the characters' back view and the style of the original. Recompose it to work at portrait aspect ratio. Emphasize the large glowing moon behind his head, purple hanging wisteria, waterfall and curling blue ukiyo-e ocean waves along both vertical edges. Head centered at x=50%, y=24%, leave 12-14% sky above his hair, shoulders at 33%, green haori above half height, dark trousers blending into rich very dark shadow fills the lower half. The center lower half must be almost solid black including behind where future typography may go, maintaining just a sliver of the wave details on the very edges. High detail Japanese hand painted 2D anime feature film still. Full bleed portrait, absolutely NO text, logo or kanji, no added people, no frame or UI.

### assets/crow.webp

Ultra wide cinematic 2.4:1 Japanese hand-painted 2D anime film still landscape background. Demon Slayer Taisho era. A striking closeup jet black kasugai crow with subtle blue ink highlights perched in profile facing left on the RIGHT THIRD of the frame, on an ancient tree branch, with a rolled-up parchment message fastened with vivid red string tied to its leg. Sharp luminous eye, rich beautifully detailed feathers. Hanging purple wisteria in upper right corner and fluttering lavender petals. In the distance an ethereal layered landscape of Japanese mountains and a sea of mist at dawn with pale peach sun breaking through behind and to the left of the crow and thin wispy lilac and blush pastel clouds, dense dark violet indigo cedar tree forest receding on the far LEFT HALF leaving shadowed dark empty negative space on left for later small white text. The bottom part of frame is very dark. Moody rich black-blue chiaroscuro, exquisite dramatic lighting rim light, detailed crisp hand inked art, celestial, poetic. No people, no letters, no words no border absolutely no text no UI.

### assets/dusk.webp and assets/dusk-mobile.webp

Ultra-wide panoramic 2.15:1 landscape still illustration, edge-to-edge polished Japanese anime key visual for Demon Slayer. NO text, lettering, logo, interface or borders. Breathtaking hand painted anime background paired with precise dark ink linework and clean cel-shading on a large and unmistakable Tanjiro Kamado from Demon Slayer. He is alone in the RIGHT THIRD, face centered at x=72%, y=29%, all of his wind-swept burgundy black hair inside frame with space above, forehead scar, hanafuda earrings, expressive intense deep burgundy eyes, calm determined, turned over his shoulder in three-quarter view facing LEFT towards viewer. Heroic close medium shot from hip up, large main character, deep black uniform, iconic turquoise green and black large checkerboard haori rippling to right edge, his katana held low with a glint of blade reaching toward bottom left. A gold rim of light picking out hair and haori. The right two thirds show a detailed, beautiful Taisho-era Japanese mountainside village at fiery vermilion sunset, glowing lanterns and roofs and distant multi-tier pagoda silhouetted against a rich persimmon and crimson sky with a large bright pale gold setting sun just to LEFT of his head at x=57%. Moody layered mountains, painterly clouds, a few red maple leaves tumbling in the breeze, rich dark indigo shadows, cinematic lighting. On the FAR LEFT, a dark foreground shadowed wooden gate and dark trees framing the vista provide very dark ink-black navy quiet negative space across left 38 percent of the frame for later typography. Transition organically from black shadows at left into brilliant landscape at right, no divider or solid panel. Rich highly finished anime movie poster. No words, no kanji, no watermark, no extra characters. Wide landscape format.

### assets/mountain.webp

A widescreen landscape illustration of a traditional Japanese mountain village in the world of Demon Slayer, hand-painted background art for a high budget anime film. Twilight, lightly textured cel-shaded detail, dusky painterly blue mountain ranges with mist, an exquisite red Japanese pagoda with illuminated windows in the LEFT THIRD framed by hanging purple wisteria racemes, a warm coral sky with a glowing golden sun low behind a distant ridge, stone steps and little glowing Japanese lanterns among cedar trees leading up to the pagoda. On the right half of the picture a dark mountain forest silhouette and shadows. Vivid tangerine and red lighting contrasts with deep indigo shadows. Striking composition, rich layered atmospheric perspective, fine linework. No people, no lettering, no icons, no border, no text or watermarks. Ultrawide 2:1 wallpaper.

### assets/revox.webp, assets/askneura.webp and assets/oncoscan.webp

A collection of THREE edge to edge landscape Japanese anime film stills stacked vertically in a SINGLE portrait sheet, 9:16 format. Each occupies EXACTLY one third of height with no gutter. All three equal rectangular panels are wide landscape, separated only by a hard cut. No words or writing anywhere, no borders. Three striking atmospheric closeup still lifes in the world of Demon Slayer, Taisho Japan. Premium hand painted Japanese anime cel animation background art, highly detailed, rich saturated colors with strong contrast, glints of light in shadow. Objects are centered. TOP THIRD: a dramatic close up of a meticulously painted traditional black Japanese rotary telephone on dark lacquered wood with scattered old coins, hot red and orange lanterns glowing in background, crimson highlights in shadows. MIDDLE THIRD: a beautiful open antique book spreading pages in warm gold light with tall book stacks, loose sheets of ivory paper blowing in the air, shafts of turquoise sunlight inside dark teal Japanese library. BOTTOM THIRD: dramatic closeup of a vintage brass and black laboratory microscope, in a shadowy Japanese apothecary with luminous purple wisteria blossoms and violet glowing glass vials, soft light from a shoji screen. Three SEPARATE images, no overlap, no split within each image, no human figures, NO text or typography.

### assets/kit.webp

A carefully composed wide 2:1 landscape rectangular Japanese anime still life from the world of Demon Slayer. A striking immaculate white kitsune fox mask with small pointed ears, graphic red flame markings around the dark eyes and a vivid red braided tassel lies face up turned slightly, on folded deep teal-green and black checkered haori fabric beside the wrapped hilt and round black guard of a katana sword. A few red Japanese maple leaves. Warm golden sliver of sunset light from upper left slices across the white porcelain, dark midnight indigo shadows, richly detailed painted cloth folds, crisp black outline, beautiful traditional cel-shaded anime film art, cinematic tight macro framing. Mask centered, filling most of middle of image. Edges in deep shadow. No text, borders, letters, no people, no watermark.

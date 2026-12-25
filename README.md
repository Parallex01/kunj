# Kunj — updated frontend

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## What changed in this version

- The navbar now contains Room Tour, Location Explorer, Amenities, About Us and Contact Us. The Kunj logo returns to the landing page.
- The Explore Stays navbar item has been removed. The room showcase remains accessible from the landing page and footer, as requested.
- The room showcase is no longer a set of cards. It presents one large room at a time, with a thin numbered line/selector and next/previous controls. Selecting another room animates it into view from the right or left.
- The existing interactive 3D room tour source (`src/tour.jsx`) has been preserved unchanged.
- Pages have been expanded with additional explanatory sections, subtle text/section entrance effects, scroll reveals and image zoom-on-hover effects.
- Unconfirmed claims such as Wi-Fi and CCTV have been removed from the page copy.
- Location Explorer uses clearly labelled illustrative sample places because the final property address has not been supplied.

## Add photos

Put JPG files in `public/images/` using these exact paths:

### `public/images/hero/`
- `hero.jpg`
- `tour.jpg`
- `nearby.jpg`
- `about-1.jpg`
- `about-2.jpg`
- `about-3.jpg`

### `public/images/rooms/`
- `single-01.jpg`, `single-02.jpg`, `single-03.jpg`, `single-04.jpg`
- `double-01.jpg`, `double-02.jpg`, `double-03.jpg`
- For every room above, also add `<room-id>-bath.jpg` and `<room-id>-balcony.jpg`.
  - Example: `single-01-bath.jpg` and `single-01-balcony.jpg`.

### `public/images/amenities/`
- `room.jpg`
- `kitchen.jpg`
- `dining.jpg`
- `common.jpg`
- `safety.jpg`

### `public/images/food/`
- `breakfast.jpg`
- `lunch.jpg`
- `snacks.jpg`
- `dinner.jpg`
- `dining.jpg`

The site displays a labelled placeholder wherever an image has not been added yet. The image component automatically uses the matching path above.

## 3D models (optional)

The 3D tour works with its built-in illustrative room scene. If you later export a room from Blender, place the GLB file at `public/models/<room-id>.glb`, for example `public/models/single-01.glb`. The existing tour checks for these files and uses them when present. Do not remove `src/tour.jsx`.

## Demo data

Room rents, availability, sizes, food prices, kitchen/laundry charges, menu, notices and location listings are illustrative sample data. Update `src/data.js` and the location listing in `src/more.jsx` when the final property information is ready.


## Photography

The current demo uses illustrative stock photography loaded from image CDNs so the pages no longer show empty image placeholders. An internet connection is required for these photos to load. These are not photographs of the actual Kunj property; replace them with your own verified room, bathroom, balcony, dining and property photos before publishing. The image mapping is maintained in `src/ui.jsx`.


## Kunj visual refresh notes
- Brand palette updated to muted red, blush and white.
- The Room Tour page now contains the seven-room horizontal selector/showcase followed by the existing interactive 3D viewer.
- The existing image URL mappings in `src/ui.jsx` have been retained and reused; the ZIP itself contains empty image folders rather than bundled local photo files. These mapped photographs load from their existing online image sources and therefore require an internet connection.
- The top navigation now includes Room Tour, Amenities, Food & Kitchen, Location Explorer, Notice Board, About Us and Contact Us.


## Recent visual updates
- Warm ruby-red and white brand theme; header and footer share the same red.
- Food and shared kitchen content are grouped under Amenities; the separate Food navigation item is removed.
- The notice board uses a corkboard photo with pinned note cards and a gentle hover lift. It is intentionally not in the navbar.
- Shared kitchen photo: `public/images/amenities/shared-kitchen.png`.
- Cork notice board texture: `public/images/notice-board-cork.webp`.
- Room showcase includes attached bathroom and private balcony preview images for each selected room.
- Interior page headings use photographic hero backgrounds.

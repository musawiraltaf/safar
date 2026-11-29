# Safar Stays

**CS4032 Web Programming · Assignment 3 · G19 · BCY-5A**  
**Topic 16 · Hotel booking**

Safar Stays is a frontend for exploring 15 fictional Pakistani hotels and 30 rooms across five destinations. Guests can compare nightly rates, select a room and dates, and confirm a simulated booking with a live total in PKR.

## Run locally

Install Node.js 22.13 or newer with npm. Extract the ZIP and open the folder containing `package.json` in a terminal.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run lint` to check source quality and `npm run build` for the production build. Use `npm start` after building to serve that build.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Featured destination and hotel collection |
| `/destinations` | Five destinations linking to their filtered hotel lists |
| `/hotels` | Search hotels, filter by city and sort by price |
| `/hotels/[id]` | Hotel details and room choices |
| `/rooms/[id]` | Selected room, capacity, amenities and nightly rate |
| `/booking/[id]` | Guest details, date validation, total price and confirmation |

Try `/hotels/apricot-house` for an example or `/hotels/unknown` for the custom missing-page view.

## Implementation

Next.js 16 App Router, React 19, TypeScript and Tailwind CSS. Local data lives in `data/hotels.ts`, and the property and room photos are bundled in `public/photos`. Records and images load without an external API.

The listing and booking form are Client Components. The listing tracks the search term, destination and sort order. The booking form tracks dates, guest name, validation and confirmation. Display pages are Server Components. Calendar-day differences determine the number of nights and the total equals nights multiplied by the selected room’s rate. Confirmation is held in memory and clears on reload.

## Team contributions

Record the pages and components each member personally implements in the shared repository before submission.

| Registered member | Roll number | Implemented pages and components |
| --- | --- | --- |
| Masab Saeed (leader) | 24I-2106 | Pending team contribution |
| Musawir Altaf | 24I-2134 | Pending team contribution |
| Moiz Hassan | 24I-2096 | Pending team contribution |

**Shared repository:** Pending team repository URL.  
**Video:** Pending group recording. Add the link here if hosted.  

## AI tools

OpenAI ChatGPT / Codex assisted with interpreting the brief, building this initial frontend, creating the mock hotel data, selecting representative stock photography and revising the interface, and preparing validation checks. The group should update this disclosure to reflect any additional assistance used.

## Demo walkthrough

1. Follow a hotel ID from the listing into its detail route. Each hotel record has two rooms, each with its own ID, image and nightly rate.
2. Open HotelExplorer.tsx to explain how search, city and sort change the displayed list.
3. Open BookingForm.tsx to explain how dates are validated and how the number of nights multiplied by the selected rate gives the total. Confirmation lives in React state.

## Photography

The hotels are fictional. The following Pexels photographs illustrate similar properties and rooms. They are stored locally so the presentation can run offline after installation.

- apricot-house: https://www.pexels.com/photo/27864869/
- the-saffron-haveli: https://www.pexels.com/photo/31426712/
- indus-river-house: https://www.pexels.com/photo/29525584/
- shigar-garden-inn: https://www.pexels.com/photo/28732841/
- margalla-house: https://www.pexels.com/photo/32806486/
- the-juniper-loft: https://www.pexels.com/photo/36726738/
- gulberg-townhouse: https://www.pexels.com/photo/18687092/
- date-palm-court: https://www.pexels.com/photo/9119626/
- saltoro-lodge: https://www.pexels.com/photo/9276418/
- the-diplomat-garden: https://www.pexels.com/photo/7174107/
- altit-terrace: https://www.pexels.com/photo/28732827/
- the-copper-courtyard: https://www.pexels.com/photo/35179854/
- rohri-guest-house: https://www.pexels.com/photo/34925655/
- satpara-stone-house: https://www.pexels.com/photo/19696887/
- blue-jacaranda: https://www.pexels.com/photo/7587470/
- hunza-double: https://www.pexels.com/photo/19737829/
- hunza-suite: https://www.pexels.com/photo/30835932/
- lahore-double: https://www.pexels.com/photo/20653866/
- lahore-suite: https://www.pexels.com/photo/28347471/
- sukkur-double: https://www.pexels.com/photo/6876832/
- sukkur-suite: https://www.pexels.com/photo/28347475/
- skardu-double: https://www.pexels.com/photo/30722813/
- skardu-suite: https://www.pexels.com/photo/34919722/
- islamabad-double: https://www.pexels.com/photo/2983198/
- islamabad-suite: https://www.pexels.com/photo/28347470/

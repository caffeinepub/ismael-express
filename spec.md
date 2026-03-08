# Ismael Express

## Current State
Single-page website with sections: Hero, About, Services, Why Us, Contact, Footer.
The "Explore Products" button in the Hero links to `#services` (scrolls within the same page).
The Services section has a "Top Brands" card as one of 4 service tiles — no actual brand logos or listings.

## Requested Changes (Diff)

### Add
- A dedicated "Explore Products" page/view (separate from the main website) that appears when the user clicks "Explore Products" in the Hero.
- A "Top Brands" section inside the Explore Products page showing brand logo cards for: JOS.A.BANK and Ralph Lauren, using their generated logos.
- A back/close button on the Explore Products page to return to the main website.

### Modify
- The "Explore Products" button in the Hero should navigate to the new Explore Products view (via React state toggle, not a scroll anchor).
- Nav should include an "Explore Products" link that also opens the new view.

### Remove
- Nothing removed.

## Implementation Plan
1. Add React state (`page`) to App — values: `"home"` | `"explore"`.
2. Create `ExploreProductsPage` component:
   - Full-page layout with its own navbar/header with a back button.
   - Top Brands section with logo cards for JOS.A.BANK and Ralph Lauren.
   - Branded imagery using generated logo assets.
3. Modify Hero "Explore Products" button to call `setPage("explore")` instead of linking to `#services`.
4. Add "Explore Products" nav link that also sets page state.
5. Render either `<MainSite />` or `<ExploreProductsPage />` based on page state.

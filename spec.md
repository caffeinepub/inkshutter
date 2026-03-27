# Inkshutter

## Current State
A printing press website branded as "PROPRINT" with sections: Hero, Services, Catalog, Why Us, Gallery, Quote form, Footer. All references say PROPRINT/PrintPress Pro.

## Requested Changes (Diff)

### Add
- Wallpaper Shop page/section (accessible via nav "Shop Wallpapers") with a product grid of wallpaper designs
- Customization panel per wallpaper: select size (dimensions), material (matte, glossy, fabric), quantity, and room type (bedroom, office, hotel, living room)
- Live price calculator that updates total price based on selected options
- Add to Cart / Order Now button that triggers the quote form pre-filled with wallpaper details

### Modify
- Replace all "PROPRINT" / "PrintPress Pro" branding with "Inkshutter"
- Update nav logo text and footer branding to "Inkshutter"
- Update email/contact placeholder to reflect Inkshutter brand
- Gallery section title updated to reference Inkshutter
- Add "Shop Wallpapers" nav link pointing to the new wallpaper shop section

### Remove
- Nothing removed

## Implementation Plan
1. Update all brand name references from PROPRINT/PrintPress to Inkshutter throughout App.tsx
2. Add a WallpaperShopSection component with:
   - Grid of 6-8 wallpaper design cards (gradient-based previews with pattern names)
   - Each card has a "Customize & Order" button
   - A customization dialog/modal per wallpaper with: size selector (4x8ft, 8x10ft, 10x12ft, custom sqft input), material selector (matte/glossy/fabric), quantity stepper, room type selector
   - Real-time price calculation: base price × sqft × material multiplier × quantity
   - "Place Order" CTA that scrolls to quote section pre-filled with details
3. Add "Shop" nav link in navbar
4. Update footer brand references

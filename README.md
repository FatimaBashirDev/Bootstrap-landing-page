# Biccas Website - Image Assets

This file contains information about the image assets required for the Biccas website.

## Required Images

### Hero Section Images
| File Path | Description | Recommended Size | Notes |
|-----------|-------------|------------------|-------|
| `images/hero-person.jpg` | Main hero image - Young man in black hoodie with glasses | 400x500px | Main focal point of hero section |
| `images/card-debit.png` | Credit card mockup | 200x120 debit card with chippx | Shows |

### Icon Images
| File Path | Description | Recommended Size |
|-----------|-------------|------------------|
| `images/icon-check.svg` | Purple checkmark icon | 24x24px (already created) |
| `images/icon-notification.svg` | Yellow notification bell icon | 24x24px (already created) |
| `images/icon-calendar.svg` | Orange calendar icon | 24x24px (already created) |

### Company Logo Images
| File Path | Description | Recommended Size |
|-----------|-------------|------------------|
| `images/logo-unsplash.png` | Unsplash company logo | 120x40px |
| `images/logo-notion.png` | Notion company logo | 120x40px |
| `images/logo-intercom.png` | Intercom company logo | 120x40px |
| `images/logo-descript.png` | Descript company logo | 120x40px |
| `images/logo-grammarly.png` | Grammarly company logo | 120x40px |

## Notes

1. **Placeholder Images**: The website is configured with fallback placeholder images using `placehold.co` service. If actual images are not provided, the site will still display correctly with placeholders.

2. **SVG Icons**: Three SVG icons have been created:
   - `icon-check.svg` - Purple background with white checkmark
   - `icon-notification.svg` - Yellow background with bell icon
   - `icon-calendar.svg` - Orange background with calendar icon

3. **Logo Colors**: Company logos are displayed in grayscale and gain full color on hover.

4. **Image Optimization**: All images should be optimized for web use (compressed, appropriate format).

## File Structure

```
bootsrap-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── icon-check.svg (created)
│   ├── icon-notification.svg (created)
│   ├── icon-calendar.svg (created)
│   ├── hero-person.jpg (needs to be added)
│   ├── card-debit.png (needs to be added)
│   ├── logo-unsplash.png (needs to be added)
│   ├── logo-notion.png (needs to be added)
│   ├── logo-intercom.png (needs to be added)
│   ├── logo-descript.png (needs to be added)
│   └── logo-grammarly.png (needs to be added)
└── README.md
```

## Color Palette

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Primary/Mint | #4ECDC4 | Main accent, buttons, highlights |
| Background Light | #F5F9F9 | Hero section background |
| Text Dark | #1A1A1A | Headings, primary text |
| Text Gray | #6B7280 | Body text, secondary elements |
| Purple Accent | #6366F1 | Checkmark icon background |
| Yellow Accent | #FBBF24 | Notification icon |
| Orange Accent | #FB923C | Calendar icon |
| White | #FFFFFF | Cards, buttons text |

## Typography

- **Primary Font**: Inter (Google Fonts)
- **Secondary Font**: Poppins (Google Fonts)
- **Heading Size**: 48-56px (desktop), 32-38px (tablet), 28px (mobile)
- **Body Text**: 16-18px

## Features Implemented

1. ✅ Fixed top navbar with scroll effect
2. ✅ Responsive hamburger menu for mobile
3. ✅ Two-column hero layout
4. ✅ Floating UI elements with animations
5. ✅ Logo section with company logos
6. ✅ Smooth scroll and hover effects
7. ✅ Mobile-first responsive design
8. ✅ Bootstrap 5.3 grid system

---

*For questions or support, please refer to the main documentation.*

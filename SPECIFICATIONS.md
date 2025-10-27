# Exact Design Specifications

## Layout Dimensions (MacBook Pro 16" - 1600px)

### Overall Layout
- **Total Width**: 1600px
- **Total Height**: 689px
- **Left Widget (Empty)**: 836px × 689px
- **Right Column**: 764px (remaining width)

### About Me Widget
- **Dimensions**: 720px × 316px
- **Header Height**: 49px
- **Header Width**: 597px
- **Content Area Height**: 175px (scrollable)

### Gallery Widget
- **Dimensions**: 720px × 330px
- **Gallery Images**: 180px × 180px
- **Image Gap**: 12px

## Color Specifications

### About Me Widget Colors
| Element | Color | Usage |
|---------|-------|-------|
| Widget Background | `#363C43` | Main container bg |
| Active Tab Background | `#28292F` | Selected tab pill |
| Active Tab Text | `#FFFFFF` (100%) | Selected tab text |
| Inactive Tab Text | `rgba(255, 255, 255, 0.24)` | Linear 24 |
| Icon Gray | `rgba(64, 64, 64, 0.4)` | Gray 40 for symbols |
| Content Text | `#969696` | Body text |
| Scrollbar | `#4A4E54` | Scrollbar thumb |

### Gallery Widget Colors
| Element | Color | Usage |
|---------|-------|-------|
| Widget Background | `#363C43` | Main container bg |
| Gallery Label Background | `#171717` (100%) | "Gallery" pill bg |
| Gallery Label Text | `#FFFFFF` (100%) | "Gallery" text |
| Arrow Button Background | `rgba(255, 255, 255, 0.1)` | Linear 100 |
| Arrow Icon | `rgba(0, 0, 0, 0.2)` | 000000 20% |

## Component Details

### About Me Header
- **Question mark icon**: 32px × 32px, circular, bg: Gray 40
- **Grid icon**: 32px × 32px, rounded, 6 boxes (3×2 grid), bg: Gray 40
- **Tab pills**: rounded-pill (24px radius)
- **Tab spacing**: 8px gap between tabs

### Gallery Header
- **Gallery pill**: 150px × 48px, bg: #171717
- **Add Image button**: ~120px × 40px, rounded-pill
- **Arrow buttons**: 48px × 48px, circular, gap: 12px

## Implementation Notes

✓ Fixed dimensions (not responsive below 1600px width)
✓ Left area remains empty (reserved space)
✓ Widgets aligned to start of right column
✓ 24px gap between About Me and Gallery widgets
✓ Custom scrollbar: 4px width, transparent track
✓ All text uses system font stack
✓ Smooth transitions: 180ms cubic-bezier(0.2, 0.8, 0.2, 1)

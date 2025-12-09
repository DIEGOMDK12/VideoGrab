# Design Guidelines: Professional Video Downloader Platform

## Design Approach
**Reference-Based**: Drawing inspiration from modern SaaS tools like Linear (clean interface), Vercel (professional aesthetic), and Stripe (trustworthy simplicity). The design must combat the "sketchy downloader site" stigma with exceptional polish and clarity.

## Core Design Principles
1. **Trust Through Simplicity**: Minimal distractions, clear hierarchy, professional presentation
2. **Action-Focused**: The download workflow is the hero - make it effortless
3. **Transparency**: Show what's happening at every step (validation, processing, downloading)

## Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, and 12 for consistent rhythm (p-4, gap-6, mb-8, py-12)

**Page Structure**:
- Hero Section (60vh on desktop, natural height mobile): Value proposition + immediate action
- How It Works: 3-step visual guide with icons
- Supported Platforms: Logo grid showing YouTube, Instagram, TikTok
- FAQ Section: Common questions about legality, formats, quality
- Footer: Links, disclaimer, contact

## Typography Hierarchy
**Font Stack**: 
- Primary: Inter or DM Sans (clean, modern, professional)
- Monospace: JetBrains Mono for URLs/technical text

**Scale**:
- Hero Headline: text-5xl md:text-6xl font-bold
- Section Headers: text-3xl md:text-4xl font-bold
- Subheadings: text-xl md:text-2xl font-semibold
- Body: text-base md:text-lg
- Captions/Labels: text-sm
- Input Fields: text-base

## Component Library

### Primary Download Card (Centerpiece)
- Max width: max-w-3xl centered
- Generous padding: p-8 md:p-12
- Elevated with subtle shadow
- Contains:
  - Large URL input field (h-14 md:h-16) with placeholder "Paste video URL from YouTube, Instagram, or TikTok..."
  - Platform indicator icons that appear when URL is detected
  - Primary download button (h-14 md:h-16, full width on mobile, auto on desktop)
  - Supported formats indicator below (MP4, quality options)

### Video Preview Card (Shows After URL Validation)
- Thumbnail preview (16:9 ratio, max-w-sm)
- Video title (font-semibold, text-lg)
- Duration badge
- Platform badge (YouTube/Instagram/TikTok with respective icon)
- Quality selector dropdown
- Confirm download button

### Progress Indicator
- Linear progress bar with percentage
- Status text ("Processing video...", "Downloading...", "Complete!")
- Estimated time remaining
- Cancel button option

### How It Works Steps
Grid: grid-cols-1 md:grid-cols-3 gap-8
Each step card:
- Large step number (text-4xl font-bold, opacity-20)
- Icon representation
- Step title (font-semibold, text-lg)
- Brief description (text-base)

### Platform Logos Grid
- 3 columns on all viewports
- Logo cards with hover lift effect
- Platform name below each
- "More coming soon" placeholder

### Navigation
- Sticky header (backdrop-blur)
- Logo left, minimal navigation right
- Mobile: Hamburger menu
- CTA button in header ("Get Started" or "Try Now")

### Footer
- Two-column layout (md:grid-cols-2)
- Left: Quick links, About, Privacy Policy, Terms
- Right: Disclaimer about fair use and copyright
- Bottom: Copyright and social links

## Interaction Patterns

**Input Validation**:
- Real-time URL detection with platform icon display
- Error states with clear messaging ("Invalid URL", "Platform not supported")
- Success state with green checkmark

**Download Flow**:
1. Paste URL → Auto-detect platform
2. Show video preview with metadata
3. Select quality → Click download
4. Show progress → Auto-download on complete

**Loading States**:
- Skeleton loaders for video preview
- Spinner for processing
- Progress bar for download
- Disable inputs during processing

## Images

**Hero Background** (Large):
- Abstract gradient mesh or tech-inspired pattern
- Subtle animation (slow gradient shift)
- Overlaid with semi-transparent backdrop for text readability

**Platform Icons**:
- Official YouTube, Instagram, TikTok logos
- Consistent sizing (h-12 w-12)
- Used in supported platforms grid and input validation

**How It Works Icons**:
- Copy/paste icon (Step 1)
- Processing/gear icon (Step 2)
- Download arrow icon (Step 3)
- Use Heroicons or similar library

## Trust Signals
- "100% Free - No Registration Required" badge in hero
- "Safe & Secure" with shield icon
- "Privacy Respected - No Data Stored" footer text
- Professional typography and spacing throughout
- Clear legal disclaimer in footer

## Mobile Optimization
- Stack all multi-column layouts to single column
- Sticky download button on mobile when scrolling
- Touch-friendly input sizes (minimum h-12)
- Simplified hero on mobile (reduce text, focus on CTA)
- Collapsible FAQ accordion

## Critical Constraints
- No intrusive ads or pop-ups
- No auto-playing media
- Clear, accessible focus states on all interactive elements
- Fast load times - minimize heavy assets
- Responsive across all viewports (320px to 4K)

This design prioritizes user trust, workflow clarity, and professional presentation to differentiate from low-quality downloader sites.
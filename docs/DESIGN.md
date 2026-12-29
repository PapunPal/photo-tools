# Design specification

## Visual system
White background, navy text #172033, indigo primary #4F46E5, subtle gray borders and rounded cards. Use system fonts, comfortable spacing and consistent button sizes. Check contrast in all interactive states. Keep brand text and logo replaceable.

## Home layout
Header with working brand, All tools and About links. Main heading Free Photo Tools, short explanation, then a responsive grid of six tool cards. Each card has a descriptive title, a one-sentence purpose and a link to its own page. Explain local processing near the grid. Footer links to Privacy, About and Contact.

## Tool page layout
Header and breadcrumb
Main heading and short tool description
Large dashed drop area with Choose Images button and supported formats
Selected files with previews, size and remove controls
Tool options and primary Convert, Compress or Resize button
Progress or error status
Results with downloads and size information
How to use, format notes and related tools
Footer

## Mobile and accessibility
Stack controls on narrow screens. Use real buttons and labeled inputs. Ensure keyboard navigation, visible focus, screen reader status announcements and usable touch targets. Drag and drop must have a file-picker alternative. Avoid automatic motion and intrusive overlays. Test at 320 px width and larger.

## States
Specify empty, selected, processing, success, partial failure and invalid input states. Keep results distinguishable from ads if ads are added later. Reserve space for future ad placements without showing placeholders at launch.


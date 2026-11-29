# BooklyPro digital evolution system

Original digital-adventure style inspired by the user's interest in Digimon. No franchise characters, logos or copied illustrations.

Use client/src/tokens.css for all colors and fonts. Blue field (OKLCH 35% .16 262), orange actions (78% .175 60), ice paper (97% .012 240). Oxanium display, Figtree body, self hosted with OFL licenses in client/public/fonts. A deep blue shared header, clipped corner console shapes and functional progress indicators connect public pages and app screens. The public booking demo is labelled as fictional and never calls booking APIs.

Keep existing routes and API wiring. Additions are /demo and links to it. Hero headline, one sentence and a usable service choice lead into that route. Keep actual business data in the existing catalogue separate from fictional demo data. Do not invent customers, testimonials, operating metrics or real availability for the demo.

The demo's bookings and status changes exist only in React memory. Refresh resets them. WhatsApp only prepares a message and requires the visitor to choose a recipient and send it. No demo registration or external notification is performed.

Controls need visible focus, disabled and selected states. Typography uses sentence case for labels, 16px body text, and reduced motion support. Layouts must work at 375px and keep a centered capped width on large screens.

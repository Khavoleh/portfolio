# Contacts

## Purpose

The contacts page is how a visitor reaches Oleh after being convinced by the rest of the portfolio. It frames the audience (recruiters/hiring managers, consulting contacts, fellow engineers) via an intro, then gives three ways to act: direct contact details (email, Telegram, location with its time zone), a row of professional social links (LinkedIn, GitHub, Telegram), and a closing CTA that loops back to the CV / experience timeline rather than ending the journey.

## Data model

```mermaid
erDiagram
  SOCIAL_LINK {
    string href "external profile URL, sourced from shared SOCIALS constants"
    string label "visible text, e.g. 'LinkedIn'"
    Component icon "SVG icon component"
    string ariaKey "i18n key for the link's aria-label"
  }
```

`SOCIAL_LINK` (`@shared/interfaces`) backs the static `SOCIAL_LINKS` array (`social-links/social-links.ts`) — three fixed entries (LinkedIn, Telegram, GitHub), no persistence, no relations to other entities.

## Implementation nuances

- The location card shows the city (Edmonton) and the zone name ("Mountain Time") as static i18n strings. No UTC offset is computed, so nothing runs client-side.
- Telegram appears twice with different treatment: a direct-contact card showing the hardcoded plain-text handle `@khavol` (no i18n key), and a `SOCIAL_LINKS` icon card with an i18n aria-label. This is two intentional presentations of the same channel, not a duplication bug.

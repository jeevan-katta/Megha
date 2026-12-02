# Phase 2 — local corporate extension

## Route / module migration map

- `/`: new server-rendered corporate homepage. `/shop`: existing Home component, preserved.
- Commerce URLs, payment/shipping APIs, account, inventory and auth remain in place.
- Corporate routes share a scoped header/footer within the existing SiteShell; the commerce shell is retained for `/shop`, catalogue, cart, checkout and account.
- `/machines/[slug]` resolves known category slugs first, then existing machine records. No second conflicting Next.js dynamic route.
- `/industries/*`, `/about`, `/why-megha`, `/support`, `/contact`: corporate templates with existing enquiry/service links.
- Leads extend Entity records: sales uses `enquiries`, service uses `service-requests`. No duplicate request collection; quotations update the same enquiry.
- `/admin/leads` and detail reuse existing session/RBAC, navigation, API client and styles.
- Existing content module gains corporate/category/industry/service sections and provenance. Only published records are public.

## Evidence and publication

Sources reviewed: 23-page Master Content & Page Architecture v1 dated 6 November 2026; supplied 12-page scanned Megha catalogue; current repository and Girbau homepage (design reference only).

Model capacities and specifications on machine detail pages come from the live catalogue. Company history, office contacts were taken from page 12 of the supplied catalogue, which lists the factory in IDA Jeedimetla. Company history and office details are corroborated by [Megha's brochure](https://5.imimg.com/data5/SELLER/Doc/2024/10/455301201/PL/OF/FI/3160650/15-kg-industrial-washer-and-dryer.pdf). Corporate contacts, the company video and identified social URLs are maintained in `apps/frontend/src/features/corporate/company.ts`. The client should confirm current telephone routing, addresses and account ownership before launch.

Girbau content, branding, product specifications and imagery are not copied. Visual direction: large industrial hero, clear navigation, editorial product/industry sections, restrained blue, contextual expert enquiries.

The approved Phase 2 changes are published together from the main branch. The frontend and API use separate Vercel projects. Both projects need the Phase 2 build for the corporate enquiry flow and Admin Leads.

## Review and content management

- Open `http://127.0.0.1:3000/`; the full enquiry dialog opens on entry to the corporate site and on refresh. It is dismissible and does not reopen on every internal navigation. Expert buttons reopen the form with page/machine/model context.
- `/shop` renders the existing shop Home component. Commerce URLs remain unchanged. The shop header links back to the corporate site.
- `/admin/leads` shows corporate submissions with search, date/assignee filters, pagination, new/due/quote counts and detail links. Sales sees sales enquiries; Service Manager sees service enquiries; administrators see both. Other roles are denied by the API.
- Lead detail supports status, assignment, priority, private notes, dated follow-ups and the existing quotation/service editor. Qualify a sales lead before preparing its quotation. The same Entity record is used throughout. Public customer records exclude internal notes and lead metadata.
- Content editors can use Website Content with section `corporate` and slug `home`, `about`, `why-megha`, `support` or `contact` to override the title/introduction. Category, industry and service introductions use their respective section and route slug. Templates supply the remaining structured editorial content. No separate CMS is introduced.
- Draft/review content remains private. Corporate approval/publication requires source and verification date; the server records the approving staff member. Published introductions are revalidated after 60 seconds. Model facts still use the existing catalogue.
- Machine details expose active existing models and only verified compatible spare-part links. No speculative capacities, new model records or invented pricing are seeded.

## Media

The corporate pages serve optimized WebP files from `apps/frontend/public/assets/editorial`. Equipment family illustrations and the spare-parts sheet come from Megha's supplied catalogue. Individual machine cards use the corresponding live catalogue record.

The planning photograph shows commercial laundry staff at work and is by [Tima Miroshnichenko via Pexels](https://www.pexels.com/photo/man-and-woman-working-in-laundry-room-8774657/). The hero shows commercial washer doors. The sector photographs illustrate the visitor's working environment. They are editorial photographs sourced from Unsplash, with source image IDs listed below.

| Photograph  | Unsplash source image ID         |
| ----------- | -------------------------------- |
| Laundry     | photo-1545173168-9f1947eebb7f    |
| Hospitality | photo-1611892440504-42a792e24d32 |
| Healthcare  | photo-1519494026892-80bbd2d6fd0d |
| Textiles    | photo-1489987707025-afc232f7ea0f |
| Workshop    | photo-1581092160562-40aa08e78837 |
| Campus      | photo-1562774053-701939374585    |
| Garments    | photo-1441986300917-64674bd600d8 |

## Local verification

Lint, TypeScript and frontend/API production builds passed. All 15 unit tests passed. Isolated API tests cover lead validation, duplicate submissions, privacy/RBAC, follow-ups, quotation handoff, service routing and verified machine-model compatibility. Existing Razorpay payment and Shiprocket fulfilment suites passed with mocked providers. Browser checks opened 31 routes without page errors, exercised shop cart actions and corporate search/menu navigation, and checked 1440px, 820px and 390px layouts with all images loaded and no horizontal overflow. A labelled `DEMO Corporate Walkthrough` enquiry (`MEGHA-LEAD-2026-000001`) was created through the real local UI and verified in Admin Leads. No real payment, courier booking or outbound contact was made for this test.

## Company history and procurement documents

Megha’s [certification gallery](https://meghalaundryequipments.com/certification/) publishes an Udyam record dated 5 May 2021 and an ISO 9001:2015 certificate issued 30 May 2022 with a stated expiry of 29 May 2025. The corporate homepage and About page describe the historical records. A renewed certificate is needed to claim current coverage. The 2004 date is the company history in Megha’s brochure, distinct from the enterprise registration. The 2016 equipment film is linked from About.

Additional editorial photographs are from Pexels. The sector tiles use the [guest room](https://www.pexels.com/photo/271624/) and [hospital entrance](https://www.pexels.com/photo/263402/). Equipment scenes use the [industrial laundry handoff](https://www.pexels.com/photo/8774570/) and [finished hotel linen](https://www.pexels.com/photo/6466228/) to illustrate working environments.

### In-app company documents

The two historical scans are exact copies of the [ISO record](https://meghalaundryequipments.com/wp-content/uploads/2023/11/ISO-22-23g-1-scaled.jpg) and [Udyam record](https://meghalaundryequipments.com/wp-content/uploads/2023/11/MSME-Certificate-22-scaled.jpg) published in the company gallery. The brochure download is the supplied 12-page company catalogue. All three are served from this application. The page reader uses individual WebP facsimiles, so reading one page does not require downloading the entire PDF.

Additional company background was checked against [Megha’s founder profile](https://meghalaundryequipments.com/about-us/) and [historical company brochure, page 8](https://img.tradeindia.com/fm/4601031/7.pdf#page=8). The barrier and finishing range descriptions use Megha’s [MBWE](https://meghalaundryequipments.com/hygienic-barrier-washer-extractor/) and [MSCMA](https://meghalaundryequipments.com/automatic-saree-rolling-machine/) pages. The stain-treatment range is described in the [company product guide](https://meghalaundryequipments.com/laundry-detergents-chemicals/). No independent award or more recent ISO certificate was identified in the records reviewed.

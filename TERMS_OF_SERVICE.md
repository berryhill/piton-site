# PITON STUDIO TERMS OF SERVICE

**Last Updated:** December 22, 2026

These Terms of Service ("Terms") are a legally binding agreement between you ("you" or "User") and Pineapple Workshop LLC ("Piton Studio", "we", "us", or "our") governing your access to and use of the Piton Studio website (https://pitonstudio.com), Piton Studio software applications, pre-open-source and beta builds, the Piton CAD engine, the `piton` CLI, `piton-mcp`, SDKs, documentation, and official Piton Studio community channels including Discord (collectively, the "Services").

By downloading, installing, accessing, or using any part of the Services, or by clicking "I Agree" / accepting server rules where prompted, you agree to be bound by these Terms. If you use the Services on behalf of a business, shop, studio, or other legal entity, you represent that you have authority to bind that entity to these Terms, and "you" refers to that entity.

---

## 1. ELIGIBILITY

You must be at least 13 years old (or the minimum age of digital consent in your country, if higher) to use the Services. If you are under the age of majority where you live, you may only use the Services with the consent and supervision of a parent or legal guardian who agrees to these Terms.

---

## 2. OPEN-SOURCE COMPONENTS, COMMERCIAL CAD ENGINE & BETA BUILDS

Piton Studio combines open-source software workflows with proprietary, pre-release, and commercially licensed CAD engine technology. Because different components carry different rights, these Terms distinguish between:

**(a) Open-Source Components:** Any source code we publicly release in an official Piton Studio repository under a designated open-source license (such as Apache-2.0, MIT, AGPL, or another OSI-approved license). Your rights to copy, modify, and redistribute that published source code are governed strictly by the applicable `LICENSE` file in that repository. If a conflict exists between these Terms and the applicable open-source license for publicly released source code, the open-source license controls solely for that source code.

**(b) Proprietary, Pre-Release & Commercial Engine Components:** Any Piton Studio binaries, pre-open-source beta builds, proprietary CAD engine modules, geometry/assembly solvers, commercial extensions, enterprise plugins, or other software whose source code has not been publicly released by us under an open-source license ("Proprietary Components"). Proprietary Components are governed by these Terms and, where applicable, a separate Commercial License Agreement.

**(c) Website, Distribution & Community Services:** Our website, release channels, documentation, and official Discord server, which are always governed by these Terms.

**No Implied Open-Source Commitment:** Public statements regarding open-source plans or the release of certain components under an open-source license do not obligate us to release all components—including the CAD engine, advanced solvers, commercial features, or future modules—under an open-source license. We reserve the right to offer dual-licensed, source-available, or commercial/proprietary versions of the CAD engine and related services at any time.

---

## 3. LICENSE GRANT & CAD ENGINE COMMERCIALIZATION RESTRICTIONS

Subject to your compliance with these Terms, during the public beta and for any free tier we offer, we grant you a limited, revocable, non-exclusive, non-transferable, non-sublicensable license to download, install, and run official builds of Piton Studio locally on devices you own or control for personal, educational, and internal business design workflows (including designing physical parts, assemblies, interiors, landscapes, or structures for your own projects or clients, subject to Section 7).

**Restrictions on Proprietary Components & the CAD Engine:** Unless expressly authorized by an applicable open-source `LICENSE` file or a separate signed Commercial License Agreement with Pineapple Workshop LLC, you agree NOT to:

- Resell, rent, lease, sublicense, redistribute, mirror, or publicly re-host Piton Studio beta installers, Proprietary Components, or CAD engine binaries (instead, link others to https://pitonstudio.com or our official release channels);
- Embed, wrap, white-label, or incorporate the Piton CAD engine, solvers, or Proprietary Components into a competing CAD application, commercial SDK, or hosted/managed SaaS, API, or cloud CAD service offered to third parties;
- Bypass, disable, or circumvent any license key, usage limit, safety invariant, or technical restriction in any Proprietary Component or commercial tier;
- Decompile, disassemble, or reverse-engineer Proprietary Components, EXCEPT to the extent expressly permitted by applicable mandatory law or required by the licenses of bundled third-party open-source libraries (see Section 8);
- Remove, alter, or obscure any copyright, trademark, safety, or third-party license notices.

If you want to embed, OEM, white-label, or build a commercial hosted product on top of the Piton CAD engine, contact [matt@berryhill.dev](mailto:matt@berryhill.dev) for a Commercial Engine License.

---

## 4. FUTURE COMMERCIAL OFFERINGS, DUAL LICENSING & PAID TIERS

While the current public beta is offered free of charge, we may introduce commercial CAD engine licenses, dual-licensing options, paid desktop/team features, enterprise support, or hosted cloud services in the future.

- Any future paid features or commercial engine licenses will require your affirmative opt-in and will be governed by published pricing and supplemental commercial terms.
- Free beta access does not guarantee permanent free access to future commercial engine modules, enterprise features, or hosted services.
- For any components publicly released under an open-source license, rights already granted under that open-source license for published versions remain governed by that license.

---

## 5. YOUR PROJECTS, EXPORTS & LOCAL-FIRST DATA OWNERSHIP

Piton Studio is designed to run locally on your machine.

- **Full Ownership:** You retain 100% ownership of all CAD models, sketches, parameters, scripts, assemblies, drawings, terrain files, and exports (including STEP, IFC, STL, 3MF, SVG, PDF, CSV, and JSON files) that you create using Piton Studio ("User Content"). We claim no ownership interest in your User Content.
- **No Training on Local Projects:** We do not collect your local CAD project files or use your private local designs to train AI models.
- **Your Backup Responsibility:** Piton Studio persists project data locally (including browser OPFS and local SQLite storage). During beta and across version upgrades, local storage formats and schemas may change. You are solely responsible for backing up and exporting your projects regularly. We are not liable for any loss or corruption of locally stored files.

---

## 6. BRING YOUR OWN AI HARNESS (MCP / CLI) & THIRD-PARTY AI SERVICES

Piton Studio provides local MCP (`piton-mcp`) and CLI (`piton`) interfaces allowing you to connect external AI coding and agent harnesses (such as Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw, or custom agents) using your own accounts, API keys, and models.

- **Third-Party Provider Terms:** Your use of any third-party AI model, harness, or API—including API costs, subscriptions, rate limits, privacy practices, and whether that provider trains on your prompts or geometry—is strictly between you and that third-party provider. We have no control over and assume no liability for third-party AI tools or charges.
- **Duty to Verify AI Outputs:** AI models driving CAD tools can hallucinate or introduce subtle, severe errors—including wrong dimensions, missing tolerances, invalid mate constraints, improper material specs, or unsafe structural/MEP layouts. You are solely responsible for reviewing, measuring, and validating every AI-generated or AI-modified design before relying on it.

---

## 7. CRITICAL ENGINEERING, FABRICATION & SAFETY DISCLAIMER (REVIEW-ONLY)

READ THIS SECTION CAREFULLY. PITON STUDIO IS A DESIGN, MODELING, AND DRAFTING AID ONLY. ALL OUTPUTS ARE REVIEW-ONLY.

- **Not Certified Engineering Software:** Piton Studio is NOT certified engineering, architectural, structural, civil, mechanical, electrical, or plumbing software. Nothing generated by Piton Studio—including 3D B-rep geometry, assembly interference/clearance reports, mass/CoM calculations, BOMs, tube cut lists, rebar/framing/MEP layouts, code heuristics, or 2D drawings—constitutes a Professional Engineer (P.E. / P.Eng. / CEng) or licensed architect stamp, engineering sign-off, building-code compliance certificate, or permit approval.
- **No Fabrication Release or Machine Actuation:** Build success, constraint resolution, validation checks, or file exports NEVER authorize fabrication, manufacturing, CNC machining, welding, 3D printing, concrete pouring, construction, or physical machine actuation.
- **Terrain & Geospatial Disclaimer:** Terrain meshes, elevation contours, and site models derived from public-domain datasets (such as USGS 3DEP or NAIP) or user-imported files are NOT survey-grade and must NEVER be used as a substitute for a licensed land survey, geotechnical investigation, utility locate, or grading permit.
- **Sole User Responsibility:** Before cutting, machining, welding, printing, assembling, remodeling, or constructing any physical object or structure—particularly anything load-bearing, pressurized, structural, electrical, automotive, aerospace, medical, or subject to building codes—you are solely responsible for independently verifying all dimensions, tolerances, materials, safety factors, and local regulations, and obtaining review and sign-off from qualified licensed professionals where required.

---

## 8. THIRD-PARTY OPEN-SOURCE SOFTWARE & PUBLIC DATA

Piton Studio incorporates third-party open-source software and public-domain data, including without limitation:

- OpenCASCADE Technology / `replicad-opencascadejs` (licensed under LGPL-2.1)
- Manifold (Apache-2.0)
- SQLite WASM (Apache-2.0 / Public Domain)
- Three.js and GeoTIFF (MIT)
- Public-domain sample geospatial data via USGS 3DEP and NAIP

Each third-party component remains governed by its own license terms and notices (provided in our `THIRD-PARTY-NOTICES` documentation and/or repository). Nothing in these Terms restricts your rights under, or supersedes, the license of any bundled third-party open-source component—including rights to modify or relink LGPL-2.1 libraries as required by LGPL-2.1.

---

## 9. TRADEMARKS & BRANDING

"Piton", "Piton Studio", the Piton Studio logo, and related product names and trade dress are trademarks of Pineapple Workshop LLC. Neither these Terms nor any open-source license we publish grants you a license to use our trademarks, logos, or brand name to market, endorse, or distribute modified builds, forks, competing CAD engines, or commercial services without our prior written permission. Truthful factual reference (for example, stating that a file or plugin is compatible with Piton Studio) is permitted so long as it does not imply official sponsorship or endorsement.

---

## 10. COMMUNITY CONDUCT & ACCEPTABLE USE

When using our Services or participating in the Piton Studio Discord or other community channels, you agree NOT to:

- Harass, threaten, impersonate, or abuse other users or maintainers;
- Post spam, scams, malware, phishing links, pirated software, or unauthorized modified Piton Studio binaries;
- Share sensitive credentials, API keys, private personal data of others, or third-party confidential/copyrighted files you lack rights to share;
- Attempt to disrupt, scrape abusively, overload, or compromise our website, download infrastructure, or community servers;
- Use the Services to violate any applicable law or third-party intellectual property rights.

We reserve the right to moderate, remove content, or suspend or ban any user from our community channels or beta distribution at our sole discretion.

---

## 11. FEEDBACK & SUBMISSIONS

If you voluntarily submit bug reports, crash logs, feature requests, workflow ideas, comments, or suggestions via Discord, GitHub, email, or other channels ("Feedback"), you acknowledge that Feedback is non-confidential and non-proprietary. You grant Pineapple Workshop LLC a perpetual, irrevocable, worldwide, non-exclusive, transferable, sublicensable, royalty-free license to use, copy, modify, publish, distribute, and commercialize that Feedback for any purpose—including incorporating it into both open-source and commercial/proprietary versions of Piton Studio and the Piton CAD engine—without attribution, accounting, or compensation to you.

Do not submit confidential trade secrets, proprietary client designs, or information you do not have the right to license under this section as Feedback. (Formal source-code pull requests submitted to future public repositories may also be governed by a separate Contributor License Agreement or Developer Certificate of Origin.)

---

## 12. PRE-RELEASE / BETA NATURE, CHANGES & AVAILABILITY

You acknowledge that beta and pre-release versions of Piton Studio are under active development and may contain bugs, crashes, calculation or geometry inaccuracies, incomplete features, or breaking changes to file formats, CLI commands, and MCP tool schemas. We make no commitment to provide technical support, bug fixes, service levels, uptime, or backwards compatibility, and may modify, pause, or discontinue beta builds or features at any time without notice.

---

## 13. EXPORT CONTROLS & SANCTIONS

You represent that you are not located in, ordinarily resident in, or a national of any country or region subject to comprehensive U.S. or applicable international sanctions, and are not on any government restricted-party list. You agree not to export, re-export, or use the Services in violation of applicable export control laws or for prohibited end uses (including nuclear, missile, chemical, or biological weapons).

---

## 14. DISCLAIMER OF WARRANTIES

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICES, PITON STUDIO SOFTWARE, CAD ENGINE, EXPORTS, DOCUMENTATION, AND COMMUNITY RESOURCES ARE PROVIDED "AS IS" AND "AS AVAILABLE," WITH ALL FAULTS AND WITHOUT WARRANTY OF ANY KIND. PINEAPPLE WORKSHOP LLC AND ITS AFFILIATES, LICENSORS, AND CONTRIBUTORS EXPRESSLY DISCLAIM ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, PRECISION, TITLE, QUIET ENJOYMENT, AND NON-INFRINGEMENT, AS WELL AS ANY WARRANTY THAT THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, SECURE, OR FREE OF HARMFUL COMPONENTS.

---

## 15. LIMITATION OF LIABILITY

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:

**(a) Exclusion of Certain Damages:** IN NO EVENT WILL PINEAPPLE WORKSHOP LLC, ITS OFFICERS, DIRECTORS, EMPLOYEES, CONTRACTORS, LICENSORS, OR CONTRIBUTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, BUSINESS, GOODWILL, DATA, MATERIALS, TOOLING, EQUIPMENT, PROPERTY DAMAGE, PERSONAL INJURY, OR BUSINESS INTERRUPTION ARISING OUT OF OR RELATING TO THESE TERMS OR YOUR USE OF (OR INABILITY TO USE) THE SERVICES OR ANY PHYSICAL OBJECT, PART, OR STRUCTURE DESIGNED OR BUILT USING THE SERVICES—EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES AND REGARDLESS OF THE LEGAL THEORY (CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE).

**(b) Liability Cap:** OUR TOTAL CUMULATIVE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE SERVICES WILL NOT EXCEED THE GREATER OF (I) ONE HUNDRED U.S. DOLLARS (USD $100) OR (II) THE TOTAL FEES YOU ACTUALLY PAID TO PINEAPPLE WORKSHOP LLC FOR THE APPLICABLE SERVICE IN THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO LIABILITY.

**(c) Jurisdictional Savings:** Some jurisdictions do not allow the exclusion of certain warranties or the limitation or exclusion of liability for incidental, consequential, or personal-injury damages. In those jurisdictions, our liability is limited to the fullest extent permitted by applicable law.

---

## 16. INDEMNIFICATION

To the fullest extent permitted by law, you agree to defend, indemnify, and hold harmless Pineapple Workshop LLC and its affiliates, officers, employees, contractors, and contributors from and against any third-party claims, demands, damages, losses, liabilities, and reasonable legal fees arising out of or relating to: (a) any physical product, part, installation, construction, or service you design, fabricate, sell, or build using Piton Studio; (b) your failure to independently verify outputs, follow building/safety codes, or obtain required licensed engineering review; (c) your User Content or third-party AI harness usage; or (d) your breach of these Terms or violation of applicable law or third-party rights.

---

## 17. TERM, SUSPENSION & TERMINATION

These Terms remain in effect until terminated. You may stop using the Services and delete local copies of Proprietary Components at any time. We may suspend or terminate your access to beta builds, website features, or community channels immediately if you breach these Terms or create risk for other users or our systems. Upon termination of your beta license for cause, you must stop using Proprietary Components (this does not revoke rights validly held under separate open-source licenses for published open-source code, nor does it affect your ownership of your exported User Content). Sections 2 through 19 survive termination to the extent applicable.

---

## 18. GOVERNING LAW, DISPUTES & GENERAL PROVISIONS

- **Governing Law & Venue:** These Terms are governed by the laws of the State of Colorado, United States, without regard to conflict-of-law principles. Any dispute arising out of these Terms or the Services will be resolved exclusively in the state or federal courts located in the State of Colorado, United States, and you consent to personal jurisdiction in those courts, except where mandatory consumer protection laws in your jurisdiction require otherwise.
- **Informal Resolution First:** Before filing any formal legal claim, both parties agree to attempt in good faith to resolve the dispute informally by emailing [matt@berryhill.dev](mailto:matt@berryhill.dev) and allowing 30 days for resolution.
- **Entire Agreement & Precedence:** These Terms, together with any applicable open-source `LICENSE` files (for published open-source code) and any signed Commercial License Agreement (for paid/commercial engine licensing), constitute the entire agreement between you and us regarding the Services.
- **Severability & Waiver:** If any provision of these Terms is held unenforceable, the remaining provisions stay in full force. Our failure to enforce a right is not a waiver of that right.
- **Assignment:** You may not assign these Terms without our written consent. We may assign these Terms in connection with a merger, acquisition, corporate reorganization, or sale of assets.

---

## 19. CHANGES TO THESE TERMS & CONTACT

We may update these Terms as Piton Studio evolves—including when we publish open-source repositories or launch commercial CAD engine plans. When we make material changes, we will update the "Last Updated" date above and post a notice on https://pitonstudio.com and/or in `#releases` on Discord. Continuing to use the Services after changes take effect means you accept the updated Terms.

**Contact:**
Pineapple Workshop LLC  
Website: [https://pitonstudio.com](https://pitonstudio.com)  
Email: [matt@berryhill.dev](mailto:matt@berryhill.dev)  
Discord: [https://discord.gg/xJGBRC7xz](https://discord.gg/xJGBRC7xz)

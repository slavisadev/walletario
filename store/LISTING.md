# Chrome Web Store submission sheet

Copy these answers into the Chrome Web Store Developer Dashboard
(<https://chrome.google.com/webstore/devconsole>).

## Package

`node scripts/build.mjs` → `dist/localwallet-<version>.zip`. Bump `version` in `manifest.json` before each new upload.

## Store listing tab

**Name:** LocalWallet (taken from the manifest)

**Summary** (from the manifest `description`, max 132 chars):
> Track balances of your money accounts in multiple currencies, with a snapshot history log. Optionally syncs to your own Google Drive.

**Description:**

> LocalWallet is a simple, private overview of everything you own: bank accounts, savings, cash, brokerage, in any currency.
>
> • One table for all your accounts: name, currency, balance and a note, edited in place and saved instantly.
> • Totals per currency, plus a combined total in RSD and EUR using the official National Bank of Serbia (NBS) middle exchange rate, refreshed daily.
> • History: save a snapshot of your balances whenever you like (for example at the end of each month) and see how each currency and your total changed since the previous one.
> • Edit, restore or delete snapshots; moving a snapshot to another date fetches that day's rates.
> • Export and import everything as a JSON file.
> • Light and dark themes follow your system.
>
> Private by design:
> • Your data stays in your browser. There is no LocalWallet server and no account to create.
> • Optional Google sign-in keeps a copy in a hidden app-only folder of your own Google Drive, so your data follows you across computers. LocalWallet can access only its own file there, nothing else in your Drive.
> • No ads, no analytics, no tracking.
>
> Click the toolbar icon to open LocalWallet in a tab.

**Category:** Productivity → Tools (or *Lifestyle*)
**Language:** English

**Graphic assets** (all in `store/`):
| Asset | File |
|---|---|
| Store icon 128×128 | `icons/icon128.png` |
| Screenshots 1280×800 | `screenshot-1-accounts.png`, `screenshot-2-history.png`, `screenshot-3-dark.png` |
| Small promo tile 440×280 | `promo-small-440x280.png` |

**Official URL / Homepage URL:** https://github.com/slavisadev/walletario
**Support URL:** https://github.com/slavisadev/walletario/issues

## Privacy practices tab

**Single purpose:**
> Let the user record the balances of their money accounts in several currencies, see converted totals, and keep a history of balance snapshots.

**Permission justifications:**

| Permission | Justification |
|---|---|
| `storage` | Saves the user's accounts, history snapshots and cached exchange rates locally in the browser. |
| `unlimitedStorage` | The history of balance snapshots grows over time; this prevents saves from failing once the default local storage quota is reached. |
| `identity` | Used only when the user clicks "Sign in with Google", to get a token for syncing their data to their own Google Drive app-data folder. |
| Host `https://kurs.resenje.org/*` | Downloads the official National Bank of Serbia exchange rates (JSON) to convert balances into RSD and EUR totals. |
| Host `https://www.googleapis.com/*` | Google Drive API calls that read and write the extension's single data file in the user's Drive appDataFolder, only after the user signs in. |

**Remote code:** No, I am not using remote code. (All JavaScript is bundled in the package; only JSON data is fetched.)

**Data usage — what user data is collected:**
- ☑ **Financial and payment information** (account names and balances the user types in)
- ☑ **Personally identifiable information** (email address of the Google account, only when signed in, shown in the UI)
- ☑ **Authentication information** (Google OAuth token, only when signed in)
- everything else: unchecked

> Note: "collected" in the Web Store's sense includes data the extension handles and sends anywhere, including to the user's own Google Drive. Declaring it is the safe choice; the privacy policy explains that the developer never receives it.

**Certify all three:**
- ☑ I do not sell or transfer user data to third parties, outside of the approved use cases
- ☑ I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- ☑ I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL:** https://github.com/slavisadev/walletario/blob/main/PRIVACY.md
(The repository must be public for this link to work; otherwise host `PRIVACY.md` anywhere public, e.g. GitHub Pages or a gist.)

## Distribution tab

**Visibility:** Public (or Unlisted to test with a link first)
**Regions:** All regions
**Pricing:** Free

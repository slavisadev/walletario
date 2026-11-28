# LocalWallet Privacy Policy

_Last updated: 28 November 2026_

LocalWallet is a Chrome extension for keeping track of the balances of your money accounts. This policy explains what data it handles and where that data goes.

## Data the extension handles

- **The data you enter:** account names, currencies, balances, notes and history snapshots.
- **Exchange rates** downloaded from the rate service described below.
- **If you choose to sign in with Google:** an OAuth access token issued by Chrome and the email address of your Google account, which is shown in the app so you know which account it syncs to.

## Where your data is stored

- **On your device.** Everything is saved in Chrome's extension storage (`chrome.storage.local`) on your computer.
- **In your own Google Drive, only if you sign in.** The extension then saves one file, `localwallet.json`, in your Drive's hidden *app data* folder. Only LocalWallet can read that folder; it is not visible in the Drive interface and other apps cannot access it. The extension requests only the `drive.appdata` permission, so it cannot see or change any other file in your Drive.

The developer does not run any server and never receives, collects, stores or has access to your data.

## Network requests

The extension makes only these requests:

| Destination | Purpose | What is sent |
|---|---|---|
| `kurs.resenje.org` | Download official National Bank of Serbia exchange rates | The date of the rates being requested. No personal data. |
| `www.googleapis.com` (Google Drive API) | Save and load your data file, only after you sign in | Your data file, authenticated with your Google token |
| `oauth2.googleapis.com` | Revoke the Google token when you sign out | The token being revoked |

## Use of your data

Your data is used only to provide the extension's features: showing your balances and totals, keeping your history, and syncing between your own devices. It is **not** sold, transferred to third parties, used for advertising, used to determine creditworthiness or for lending, or used for any purpose unrelated to these features.

LocalWallet's use of information received from Google APIs adheres to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements, and to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Your control over your data

- **Export** a full copy at any time with *Export JSON*.
- **Sign out** to stop syncing; you can also revoke access at <https://myaccount.google.com/permissions>.
- **Delete the Drive copy** in Google Drive → Settings → Manage apps → LocalWallet → *Delete hidden app data*.
- **Uninstall** the extension to delete the data stored on your device.

## Changes

If this policy changes, the new version will be published at this address with a new date.

## Contact

Questions about this policy: open an issue at <https://github.com/slavisadev/walletario/issues>.

# Beta login backend: setup (about 10 minutes, one time)

The site is static (GitHub Pages), so beta codes and the login log live in a **private Google Sheet**
behind a small **Google Apps Script web app**. Testers only ever talk to the web app; the Sheet is never
shared or published. The admin code is stored only as a Script Property, never in this repo.

## 1. Create the Sheet
1. Go to https://sheets.google.com and create a blank spreadsheet. Name it e.g. `Lucas Games Beta`.
2. Do **not** share it with anyone, and do not use File > Share > Publish to web.

## 2. Add the script
1. In the Sheet: **Extensions > Apps Script**.
2. Delete the sample code in `Code.gs` and paste the full contents of `apps-script/Code.gs` from this repo.
3. Click **Save** (disk icon).
4. In the function dropdown at the top pick `setup` and click **Run**. Approve the permissions prompt
   (Google will say the app is unverified because it's your own script: Advanced > Go to project).
   This creates the `Codes` and `Log` tabs with headers and a random signing secret.

## 3. Set the admin code (Script Property)
1. In the Apps Script editor: **Project Settings** (gear icon) > **Script properties** > **Add script property**.
2. Property: `ADMIN_CODE`  Value: your admin code (the one you chose). Save.
   (Optional: a longer admin code is harder to guess. You can change it here any time.)
3. Leave `TOKEN_SECRET` as created by `setup`. Changing it logs everyone out.

## 4. Deploy as a web app
1. **Deploy > New deployment**. Gear icon next to "Select type" > **Web app**.
2. Description: `Lucas Games beta`.
3. **Execute as: Me** (your account).
4. **Who has access: Anyone** (this is required so testers' browsers can call it; they still can't see the Sheet).
5. Click **Deploy**, authorize if asked, then **copy the Web app URL** (it ends in `/exec`).

## 5. Point the site at it
1. Edit `config.js` in this repo and replace `PASTE_APPS_SCRIPT_WEB_APP_URL_HERE` with the `/exec` URL.
2. Commit and push to `main`. After the GitHub Pages build (about a minute) the login screen will work.

## Using it
- The owner code is checked in the browser (as a hash, not as plaintext) and works even before this backend is set up. It unlocks the games and shows the **Admin** button.
- Tester codes still need this backend.
- Once the web app is connected, log in with the owner code again so the admin panel can load codes and logs from the Sheet.
- **Codes** tab: add a code (3 to 12 digits; *Generate* makes a random 6-digit one) and a required
  "Assigned to" name, or remove a code. Removing a code logs out anyone using it the next time they load the site.
- **Login log** tab: every successful login, newest first: time, the code, and who that code is assigned to.
- You can also look at the Sheet directly; it's yours. Rows you add by hand in `Codes` work too
  (put the code in column A, the person in column B). Column B is required for the site to know whose code it is.

## Updating the script later
Paste the new code, Save, then **Deploy > Manage deployments > (pencil) Edit > Version: New version > Deploy**.
Editing the existing deployment keeps the same `/exec` URL so `config.js` doesn't change.

## Notes and limits
- Tester sessions last 30 days, admin sessions 12 hours. A tester logs in once per browser/device.
- Each new login is written to the Log tab. Re-opening the site with a saved session is not re-logged.
- A wrong code waits ~1 second before answering to slow down guessing.
- GitHub Pages only serves files, so the gate is a front door, not a vault: someone who knows a game's
  direct file path can still open it. Fine for a beta.

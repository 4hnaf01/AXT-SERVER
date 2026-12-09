AXT SERVER — FIXED WEBSITE

Upload index.html, app.js, config.js and style.css to the same folder in your
GitHub Pages repository. The supplied banner is preserved inside config.js,
so no separate banner file is required.

Server 3 now has the correct lowercase `port: 24533` property. The app also
normalizes legacy `Port` and `aCcent` spellings as a safety net.

Edit server details in the `servers` array in config.js.
Firebase sign-up/login remains inactive until valid Firebase web config keys
are added to config.js.

Server cards now show only the server name, category badges, status and JOIN button. The IP address and port are shown only inside the JOIN popup, where each value has its own COPY button.

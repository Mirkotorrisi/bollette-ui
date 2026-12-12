# bollette-ui

User Interface made with React in TypeScript.

Bollette Calcio is a fake gambling web app.

Available games are:

- ### Betting platform
- ### Slot machine
- ### Poker

Routes:

- **/**, which has 3 sections: 1) market buttons: to select current market (premier league, la liga, ligue one, serie a, eredivisie etc) 2) bet table: all programmed games for selected market (default is italy's serie a). Here you can choose to bet final result[1,x,2] or total number of goals, by selecting a button on top of it. Default is final result. 3) Ranking table, where user can see current ranking of top balances or best wins among all users.
- **/tickets** , which shows all current user's tickets, divided by their status (won, lost or ongoing), must be logged to see it

- **/log in**

- **/register**

- **/about**

- **/credits**

- **/slot**

- **/poker**

Tech Stack:

- Create React App
- Redux
- TypeScript
- Tailwind
- Scss

Social & gamification routes:

- **/leaderboard** global leaderboard (net profit / yield, weekly / monthly / all time)
- **/u/:username** public tipster profile (stats, badges, last settled tickets), shareable without login
- **/t/:ticket_id** public single ticket (share link from the tickets page)
- **/leagues** (auth) my private leagues, create / join by code; **/leagues/:id** standings + feed; **/leagues/join/:code** invite landing
- **/survivor** tournaments list + create; **/survivor/:id** rounds, players, picks

The checkout has a "Play in" selector: global balance, one of your active leagues, or a survivor tournament you are still alive in.
The navbar shows a "Daily bonus" button when the global balance drops below 10 credits.

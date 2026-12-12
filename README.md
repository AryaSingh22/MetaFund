# MetaFund

MetaFund is a React site with pages for services, features, the team, blog posts and contact information. A separate Node server provides a health check and Socket.IO messaging.

## Preview the site

Install Node.js and npm, then run the following commands from a terminal.

```sh
git clone https://github.com/AryaSingh22/MetaFund.git
cd MetaFund
npm install
npm run start-front
```

Open [the home page](http://localhost:3000) and visit [Features](http://localhost:3000/features) or [Contact](http://localhost:3000/contact). The routes are defined in [src/App.js](src/App.js).

## Local server

Run `npm run start-server` in another terminal. Once it starts, open [the health check](http://localhost:3003/ping) and look for `Ping Successful`. To launch both processes together, use `npm start` instead of the separate commands.

[server/index.js](server/index.js) imports Express, CORS and dotenv. The root manifest does not declare those packages directly. If they are missing, install them locally with `npm install --no-save express cors dotenv`.

The server keeps connected users in memory. The MongoDB connection and the authentication and message HTTP routes are commented out. The health check only confirms that the HTTP server responds.

## Frontend checks

- `npm test` starts the interactive React test runner.
- `npm run build` writes the production frontend to `build/`. The Node server runs separately.

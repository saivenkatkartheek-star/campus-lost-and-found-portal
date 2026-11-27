# Campus Lost and Found Portal
## Run locally
Install Node.js and start a local MongoDB instance, or create a MongoDB Atlas database. Open this folder in VS Code. Run npm install. Copy .env.example to .env, set MONGODB_URI to your connection string and JWT_SECRET to a long random secret (never share these). Run npm start, then open http://localhost:3000. Register and log in, create a report, search, edit, recover and delete it.
## Postman
Import postman.json. Run requests in order. Use a fresh test email for registration each time. Capture actual responses and test results. No live tests have been performed on this package.
## GitHub and Render
Create a Render Web Service connected to the repository. Build command: npm install. Start command: npm start. Set MONGODB_URI and JWT_SECRET as environment variables. Configure Atlas database user and network access for your hosting service. Verify the deployed URL and repeat tests with the collection base variable changed to that URL. Hosting availability and pricing may vary.
## Report
Capture real screenshots of the website and Postman. Update the draft to match actual implementation. This version supports account registration/login, text-based lost/found reports, search, owner-only editing/deletion and recovered status. No image upload, messaging or university email verification. Do not claim these features or unverified results. Review the code yourself before your individual demonstration.

# Online deployment

This app is prepared for a single Render Node.js web service with a persistent disk. The disk is mounted at the existing `data/` directory, so SQLite and uploaded item images/documents remain together across service restarts and deploys. A disk-backed service runs as one instance.

## Deploy

1. Push this project to a GitHub repository you control (the current checkout has no Git remote configured).
2. In Render, create a Blueprint from that repository and review `render.yaml`.
3. Set `APP_USERNAME` and `APP_PASSWORD` as private environment values when prompted. Use a unique password that is not reused elsewhere. The service returns an authentication challenge for the website and all API routes; `/healthz` is the only unauthenticated route and returns no business data.
4. Create the service and wait for `/healthz` to pass. The first deploy starts with a new database on the disk unless you separately migrate the local `data/items.sqlite` and uploaded files.
5. Open the generated HTTPS `onrender.com` address and sign in with the configured credentials.

## Existing local data

The `data/` directory is excluded from Git. Do not commit it to publish existing business data. If existing local data must appear online, transfer the SQLite file and upload folders to the service's persistent disk using a secure one-time method after the service exists. Keep a backup of the original before transferring it.

## Local use

Run `npm start` as before. Production authentication is enabled only when `NODE_ENV=production`.

## Limitations

The persistent disk requires a paid Render web service, is attached to one service instance, and causes a short interruption during deploys. This setup keeps the current SQLite application architecture; it is intended for one office/workstation user at a time, not multiple scaled app instances.

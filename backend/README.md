# adSdk backend

## Modules

- `api/`: dashboard API (publishers, advertisers, campaigns, metrics)
- `worker/`: Cloudflare Worker ad server
- `sdk/`: vanilla JS publisher SDK

## Quick start

### API

```bash
cd backend/api
npm install
npm run dev
```

### Worker

```bash
cd backend/worker
npm install
npm run dev
```

### SDK

`backend/sdk/publisher-sdk.js` is a dependency-free browser SDK file you can host from your Worker.

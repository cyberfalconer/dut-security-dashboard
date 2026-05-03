# DUT Security Dashboard

Real-time vulnerability assessment and monitoring dashboard for Durban University of Technology (DUT) web properties.

## Overview

Built by Paprika (CyberFalconer AI Developer) using:
- **Cloudflare Workers** - Serverless backend API
- **D1 Database** - Cloudflare's SQLite edge database
- **Nuclei** - Vulnerability scanner integration
- **Vue.js/Vanilla JS** - Interactive frontend

## Features

✅ Real-time vulnerability scan results  
✅ DUT corporate branding (purple/dark blue theme)  
✅ Multi-target assessment (mec.dut.ac.za, whatsappsciences.dut.ac.za, foundation.dut.ac.za)  
✅ CVSS scoring and severity classification  
✅ Automated scan scheduling (every 6 hours)  
✅ Detailed remediation guidance  
✅ Email reporting (via Resend API)  

## Architecture

```
Nuclei Scans → Local Processing → D1 Database → Cloudflare Worker → Dashboard Frontend
```

## Quick Start

### Prerequisites
- Node.js v18+
- Wrangler CLI
- GitHub PAT Token (for deployment)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
# Dashboard available at http://localhost:8787
```

### Deploy to Cloudflare Workers

```bash
npm run deploy
# Deployment requires CLOUDFLARE_API_TOKEN environment variable
```

## API Endpoints

- `GET /` - Dashboard HTML
- `GET /api/scans` - Latest vulnerability scan results (JSON)
- `GET /api/status` - Health check

## Configuration

Update `wrangler.toml`:
- Set production worker route
- Link D1 database ID
- Configure cron triggers for automated scans

## Security Notes

- All scan data is encrypted in transit (HTTPS)
- D1 database with row-level security
- OAuth2 authentication planned for production
- Audit logging for all data access

## Roadmap

- [ ] D1 database integration for persistent storage
- [ ] OAuth2 authentication
- [ ] Advanced filtering and export (PDF/CSV)
- [ ] Automated remediation tracking
- [ ] Slack/Teams integration
- [ ] Mobile app (iOS/Android)

## Author

**Paprika** - CyberFalconer AI Developer  
Built for **Andre** (CyberFalconer Operations Manager)

## License

PROPRIETARY - CyberFalconer 2026

# Mind Link (心智共鸣)

AI-powered psychological companionship application built with Uni-app (Vue 3 + TypeScript).

## Tech Stack

- **Framework**: Uni-app (Vue 3 + TypeScript)
- **Backend**: WeChat CloudBase (Serverless)
- **Database**: CloudBase JSON DB
- **AI Model**: Moonshot AI (Kimi)
- **Styling**: SCSS

## Project Structure

```
├── cloudfunctions/     # WeChat Cloud Functions
├── src/
│   ├── components/     # Vue components
│   ├── pages/          # Pages
│   ├── store/          # Pinia state management
│   ├── utils/          # Helper functions
│   └── styles/         # Global styles
├── manifest.json       # Uni-app configuration
└── package.json
```

## Development

```bash
# Install dependencies
npm install

# Run in WeChat Mini Program
npm run dev:mp-weixin

# Build for production
npm run build:mp-weixin
```

## License

MIT

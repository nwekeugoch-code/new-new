# Build Instructions for CQC Assessment Tool

## Prerequisites
- Node.js version 18.x or higher (recommended: 22.16.0)
- npm or yarn package manager

## Build Steps

### 1. Install Dependencies
Before building, you must install all required dependencies:

```bash
npm install
```

Or if using yarn:
```bash
yarn install
```

### 2. Environment Setup
Ensure you have the appropriate environment file:
- `.env` for development
- `.env.production` for production builds

### 3. Build the Application

#### Development Build
```bash
npm run start
```

#### Production Build
```bash
npm run build
```

#### Environment-Specific Builds
```bash
# Production build with production env
npm run build:prod

# Staging build
npm run build:staging

# Development build
npm run build:development
```

## Troubleshooting

### "react-scripts: not found" Error
This error occurs when dependencies are not installed. Run:
```bash
npm install
```

### Node Version Issues
If you encounter Node.js version compatibility issues:
1. Check your Node.js version: `node --version`
2. Use Node.js 18.x or higher
3. Consider using nvm to manage Node versions

### Build Output
Successful builds will create a `build/` directory containing:
- Static assets (CSS, JS, images)
- `index.html` entry point
- Asset manifest files

## Deployment
After successful build, the contents of the `build/` directory can be deployed to any static hosting service.

### Render Deployment
For Render.com deployment, this project includes a `render.yaml` configuration file that:
- Automatically installs dependencies and builds the project
- Serves the built files from the `./build` directory
- Handles client-side routing with proper rewrites
- Sets up security headers and caching

Simply connect your repository to Render and it will automatically use the configuration.
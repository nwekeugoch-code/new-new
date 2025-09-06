# Render Deployment Guide

This guide covers deploying the CQC Assessment Tool to Render.com.

## Quick Start

1. **Connect your repository** to Render.com
2. **Select "Static Site"** as the service type
3. **Render will automatically detect** the `render.yaml` configuration file
4. **Deploy!** - Render will handle the rest

## Configuration Details

The project includes a `render.yaml` file that configures:

- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `./build`
- **Node.js Version**: 18
- **Client-side Routing**: Automatic rewrites for React Router
- **Security Headers**: X-Frame-Options, X-Content-Type-Options
- **Caching**: Optimized for static assets

## Common Issues and Solutions

### "Could not find a required file. Name: index.html"

**Problem**: Render is looking for `index.html` in the wrong directory (e.g., `/opt/render/project/src/public`)

**Solution**: 
1. Ensure `render.yaml` exists in your project root
2. Verify `staticPublishPath: ./build` is set correctly
3. Check that your build process creates a `build/` directory with `index.html`

### Build Failures

**Problem**: Build fails with dependency or script errors

**Solutions**:
1. Ensure all dependencies are in `package.json`
2. Use `npm run build` locally to test
3. Check Node.js version compatibility (project uses Node 18)
4. Verify environment variables are set correctly

### Blank Page After Deployment

**Problem**: Site deploys but shows a blank page

**Solutions**:
1. Check browser console for JavaScript errors
2. Verify all environment variables are set in Render dashboard
3. Ensure API endpoints are accessible from the deployed domain
4. Check that the `homepage` field in `package.json` is correct

## Environment Variables

Set these in your Render dashboard:

- `REACT_APP_SUPABASE_URL`: Your Supabase project URL
- `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `REACT_APP_API_URL`: Your API base URL (if using external API)

## Manual Configuration (if render.yaml is not detected)

If Render doesn't automatically detect the configuration:

1. **Service Type**: Static Site
2. **Build Command**: `npm install && npm run build`
3. **Publish Directory**: `build`
4. **Node Version**: 18

## Testing Your Deployment

1. **Build locally first**: `npm run build`
2. **Test the build**: `npx serve -s build`
3. **Verify all routes work** (especially client-side routing)
4. **Check API connections** and authentication flows

## Performance Optimization

- The build includes automatic code splitting
- Static assets are cached for 1 year
- Gzip compression is enabled
- Bundle size is optimized (main bundle ~513KB gzipped)

## Support

If you encounter issues:
1. Check the Render build logs for specific error messages
2. Verify your local build works: `npm run build && npx serve -s build`
3. Compare your `render.yaml` with the provided configuration
4. Ensure all required environment variables are set

For additional help, refer to:
- [Render Static Site Documentation](https://render.com/docs/static-sites)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
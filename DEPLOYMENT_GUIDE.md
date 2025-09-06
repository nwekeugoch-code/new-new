# Qualistat Auditor Deployment Guide

## Deploying to Hostinger

This guide provides step-by-step instructions for deploying the Qualistat Auditor application to Hostinger shared hosting.

### Prerequisites

- A Hostinger hosting account
- Node.js and npm installed on your local development machine
- FTP client (like FileZilla) or access to Hostinger's File Manager

### Step 1: Prepare Your Application

1. Ensure all your code changes are committed and working correctly in your local environment.
2. Update the API URL in `.env.production` to point to your backend API:
   ```
   REACT_APP_API_URL=https://your-api-domain.com/api
   ```

### Step 2: Install Dependencies and Build the Application

1. **Install all required dependencies first:**
   ```bash
   npm install
   ```
   This step is crucial - the build will fail if dependencies are not installed.

2. **Run the build script to create an optimized production build:**
   ```bash
   npm run build
   ```
   This will create a `build` folder with all the static files needed for deployment.

3. **Alternatively, use the provided deployment script:**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```
   This script will build the application and prepare the files for deployment.

**Note:** If you encounter "react-scripts: not found" error, ensure you have run `npm install` first.

### Step 3: Upload to Hostinger

#### Option 1: Using File Manager

1. Log in to your Hostinger control panel
2. Navigate to the File Manager
3. Go to the `public_html` directory
4. Upload all files from your local `build` directory to the `public_html` directory
5. Ensure the `.htaccess` file is uploaded correctly

#### Option 2: Using FTP

1. Connect to your Hostinger hosting using an FTP client with the credentials provided by Hostinger
2. Navigate to the `public_html` directory on the remote server
3. Upload all files from your local `build` directory to the `public_html` directory
4. Ensure the `.htaccess` file is uploaded correctly

### Step 4: Configure Domain and SSL

1. If you haven't already, set up your domain in the Hostinger control panel
2. Enable SSL for your domain to ensure secure HTTPS connections
3. If using a subdomain for your API, make sure it's properly configured

### Step 5: Test Your Deployment

1. Visit your website URL to ensure the application loads correctly
2. Test all major functionality to verify everything works in the production environment
3. Check for any console errors that might indicate issues with API connections or resources

### Troubleshooting

#### "react-scripts: not found" Error
If you encounter this error during build:
1. Make sure you've run `npm install` first
2. Check that `react-scripts` is listed in your `package.json` dependencies
3. Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

#### Render Deployment Issues

##### "Could not find a required file. Name: index.html"
This error occurs when Render looks for index.html in the wrong directory. The solution:
1. Ensure you have a `render.yaml` file in your project root (included in this project)
2. The `render.yaml` file should specify `staticPublishPath: ./build`
3. Make sure your build command is `npm install && npm run build`
4. Verify that the build process completes successfully and creates a `build/` directory

##### Build Path Issues on Render
If Render is looking in `/opt/render/project/src/public` instead of the correct path:
1. Check that your `render.yaml` has the correct `staticPublishPath: ./build`
2. Ensure the build command creates files in the `build/` directory
3. Verify that `index.html` exists in the `build/` directory after building

#### Application Shows Blank Page

- Check if all files were uploaded correctly
- Verify the `.htaccess` file is present and has the correct content
- Look for JavaScript errors in the browser console

#### API Connection Issues

- Verify the API URL in `.env.production` is correct
- Ensure your API server is running and accessible
- Check for CORS issues if your API is on a different domain

#### Routing Problems

- Make sure the `.htaccess` file is properly uploaded and configured
- Test direct navigation to different routes to ensure they work

### Automated Deployment

For more efficient deployments, you can modify the `deploy.sh` script to include FTP credentials and automate the upload process. Uncomment and configure the FTP section in the script.

### Additional Resources

- [Hostinger Knowledge Base](https://support.hostinger.com/en)
- [React Deployment Documentation](https://create-react-app.dev/docs/deployment/)

## Backend API Deployment

If you're also deploying the backend API to Hostinger:

1. Check if your hosting plan supports the backend technology (Node.js, PHP, etc.)
2. Follow the specific deployment instructions for your backend framework
3. Configure environment variables for the production environment
4. Set up any necessary databases
5. Update the frontend configuration to point to the deployed API

---

For any questions or issues with deployment, please contact the development team.
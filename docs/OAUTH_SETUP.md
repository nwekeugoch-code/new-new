# OAuth Authentication Setup Guide

## Overview

This guide explains how to set up OAuth authentication for the Qualistat Auditor application using Google and Microsoft as identity providers.

## Prerequisites

- Access to Google Cloud Console and/or Microsoft Azure Portal
- Administrative access to your application's hosting environment
- Basic understanding of OAuth 2.0 authentication flow

## Setting Up Google OAuth

### 1. Create OAuth Credentials in Google Cloud Console

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth client ID"
5. Select "Web application" as the application type
6. Add a name for your OAuth client
7. Add authorized JavaScript origins:
   - Development: `http://localhost:3000`
   - Production: `https://your-production-domain.com`
8. Add authorized redirect URIs:
   - Development: `http://localhost:3000/auth/callback/google`
   - Production: `https://your-production-domain.com/auth/callback/google`
9. Click "Create"
10. Note your Client ID and Client Secret

### 2. Configure Environment Variables

Add the following to your `.env.development` and `.env.production` files:

```
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_URL=http://localhost:3000 # or your production URL
```

## Setting Up Microsoft OAuth

### 1. Register an Application in Azure Portal

1. Go to the [Azure Portal](https://portal.azure.com/)
2. Navigate to "Azure Active Directory" > "App registrations"
3. Click "New registration"
4. Enter a name for your application
5. Select supported account types (usually "Accounts in any organizational directory and personal Microsoft accounts")
6. Add redirect URIs:
   - Development: `http://localhost:3000/auth/callback/microsoft`
   - Production: `https://your-production-domain.com/auth/callback/microsoft`
7. Click "Register"
8. Note your Application (client) ID
9. Navigate to "Certificates & secrets" > "New client secret"
10. Create a new client secret and note its value

### 2. Configure Environment Variables

Add the following to your `.env.development` and `.env.production` files:

```
REACT_APP_MICROSOFT_CLIENT_ID=your_microsoft_client_id
```

## Backend Configuration

Your backend API needs to handle OAuth authentication callbacks. Ensure your backend API has the following endpoints:

- `/auth/refresh-token` - For refreshing JWT tokens
- `/auth/oauth/google` - For handling Google OAuth authentication
- `/auth/oauth/microsoft` - For handling Microsoft OAuth authentication
- `/auth/oauth/callback` - For processing OAuth provider callbacks

## Testing OAuth Authentication

1. Start your application in development mode
2. Navigate to the login page
3. Click on "Sign in with Google" or "Sign in with Microsoft"
4. You should be redirected to the respective OAuth provider's login page
5. After successful authentication, you should be redirected back to your application and logged in

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**: Ensure the redirect URIs in your OAuth provider settings exactly match the ones your application is using.

2. **CORS Issues**: If you're getting CORS errors, check that your OAuth provider's allowed origins include your application's domain.

3. **Token Refresh Failures**: Ensure your backend properly implements the token refresh mechanism and that the frontend correctly handles token expiration.

4. **State Parameter Validation**: Make sure your application validates the state parameter to prevent CSRF attacks.

### Debugging Tips

- Check browser console for errors
- Verify network requests in the browser's developer tools
- Enable verbose logging in your authentication service
- Verify environment variables are correctly loaded

## Security Considerations

1. **Never store client secrets in frontend code**
2. **Always validate OAuth state parameters**
3. **Use HTTPS in production**
4. **Implement proper token storage and refresh mechanisms**
5. **Regularly rotate client secrets**

## Additional Resources

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Microsoft Identity Platform Documentation](https://docs.microsoft.com/en-us/azure/active-directory/develop/)
- [OAuth 2.0 Specification](https://oauth.net/2/)
# Authentication System Documentation

## Overview

The Qualistat Auditor application implements a comprehensive authentication system with the following features:

1. **JWT Authentication** - Standard email/password authentication with JWT tokens
2. **OAuth Integration** - Support for Google and Microsoft authentication
3. **Token Refresh** - Automatic refresh of expired JWT tokens
4. **Secure Storage** - Secure token storage in browser local storage

## Authentication Flow

### JWT Authentication Flow

1. User enters email and password on the login page
2. Client sends credentials to the server
3. Server validates credentials and returns JWT access token and refresh token
4. Client stores tokens in local storage
5. Client includes the access token in the Authorization header for subsequent API requests
6. When the access token expires, the client uses the refresh token to obtain a new access token

### OAuth Authentication Flow

1. User clicks on "Sign in with Google" or "Sign in with Microsoft" button
2. Client redirects to the OAuth provider's authentication page
3. User authenticates with the OAuth provider
4. OAuth provider redirects back to the application with an authorization code
5. Client sends the authorization code to the server
6. Server validates the code with the OAuth provider and creates/retrieves the user account
7. Server returns JWT access token and refresh token
8. Client stores tokens and proceeds as with JWT authentication

## Key Components

### 1. API Service (`api.js`)

- Handles all API requests using Axios
- Manages JWT token inclusion in request headers
- Implements token refresh logic when receiving 401 Unauthorized responses
- Queues and retries failed requests after token refresh

### 2. Authentication Service (`authService.js`)

- Provides methods for login, registration, logout
- Handles password reset and email verification
- Manages OAuth authentication flows
- Stores and retrieves authentication tokens

### 3. Authentication Context (`AuthContext.js`)

- Provides authentication state to the entire application
- Exposes authentication methods to components
- Manages loading and error states during authentication operations

### 4. OAuth Components

- **OAuthButton.js** - Reusable button component for OAuth providers
- **OAuthCallback.js** - Handles OAuth provider redirects and processes authentication

## Token Refresh Implementation

The application implements automatic token refresh using the following approach:

1. When an API request fails with a 401 Unauthorized error, the client checks if the error is due to an expired token
2. If the token is expired and a refresh token is available, the client attempts to refresh the token
3. During token refresh, all new API requests are queued
4. After successful token refresh, the queued requests are retried with the new token
5. If token refresh fails, the user is logged out and redirected to the login page

## Security Considerations

1. **Token Storage** - Tokens are stored in browser local storage, which provides persistence but is vulnerable to XSS attacks. Consider using more secure alternatives like HttpOnly cookies for production.

2. **CSRF Protection** - The application relies on JWT tokens which are immune to CSRF attacks when properly implemented.

3. **OAuth State Parameter** - The OAuth flow includes a state parameter to prevent CSRF attacks during the OAuth redirect flow.

4. **Token Expiration** - Access tokens have a short lifespan (typically 15-60 minutes) to minimize the impact of token theft.

## Configuration

Authentication settings are configured through environment variables:

```
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# OAuth Configuration
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_MICROSOFT_CLIENT_ID=your_microsoft_client_id
REACT_APP_URL=http://localhost:3000

# Feature Flags
REACT_APP_ENABLE_OAUTH=true
REACT_APP_ENABLE_TOKEN_REFRESH=true
```

See the `.env.example` file for all available configuration options.

## Backend Requirements

The frontend authentication system expects the backend API to provide the following endpoints:

- **POST /auth/login** - Email/password authentication
- **POST /auth/register** - User registration
- **POST /auth/refresh-token** - JWT token refresh
- **POST /auth/logout** - User logout (optional)
- **POST /auth/forgot-password** - Password reset request
- **POST /auth/reset-password** - Password reset with token
- **POST /auth/verify-email** - Email verification
- **GET /auth/oauth/:provider** - OAuth authentication URL
- **POST /auth/oauth/callback** - OAuth callback processing

## Testing

The authentication system includes unit tests in `src/tests/oauth.test.js` that verify:

1. OAuth button rendering and functionality
2. OAuth login flow
3. OAuth callback processing

Run tests with:

```
npm test
```

## Future Improvements

1. **Session Management** - Add support for managing multiple sessions and devices
2. **Additional OAuth Providers** - Add support for more OAuth providers (e.g., Facebook, Apple)
3. **Two-Factor Authentication** - Implement 2FA for enhanced security
4. **Token Rotation** - Implement refresh token rotation for improved security
5. **Secure Storage** - Consider more secure token storage options
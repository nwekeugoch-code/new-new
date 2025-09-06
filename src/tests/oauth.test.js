import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';
import OAuthCallback from '../components/OAuthCallback';
import OAuthButton from '../components/OAuthButton';
import authService from '../services/authService';

// Mock the auth service
jest.mock('../services/authService', () => ({
  getOAuthLoginUrl: jest.fn(),
  handleOAuthCallback: jest.fn(),
}));

// Mock window.location
const mockLocation = {
  href: '',
  pathname: '/auth/callback/google',
  search: '?code=test_code&state=test_state',
};

Object.defineProperty(window, 'location', {
  value: mockLocation,
  writable: true,
});

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useLocation: () => mockLocation,
}));

describe('OAuth Authentication', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('OAuthButton Component', () => {
    test('renders Google OAuth button correctly', () => {
      const handleClick = jest.fn();
      render(<OAuthButton provider="google" onClick={handleClick} />);
      
      const button = screen.getByText('Sign in with Google');
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('renders Microsoft OAuth button correctly', () => {
      const handleClick = jest.fn();
      render(<OAuthButton provider="microsoft" onClick={handleClick} />);
      
      const button = screen.getByText('Sign in with Microsoft');
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('disables button when disabled prop is true', () => {
      render(<OAuthButton provider="google" onClick={jest.fn()} disabled={true} />);
      
      const button = screen.getByText('Sign in with Google');
      expect(button).toBeDisabled();
    });
  });

  describe('OAuth Login Flow', () => {
    test('clicking OAuth button redirects to provider login page', async () => {
      // Mock the getOAuthLoginUrl function
      authService.getOAuthLoginUrl.mockReturnValue('https://accounts.google.com/o/oauth2/auth');
      
      render(
        <BrowserRouter>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </BrowserRouter>
      );
      
      const googleButton = screen.getByText('Sign in with Google');
      fireEvent.click(googleButton);
      
      await waitFor(() => {
        expect(authService.getOAuthLoginUrl).toHaveBeenCalledWith('google');
        expect(window.location.href).toBe('https://accounts.google.com/o/oauth2/auth');
      });
    });
  });

  describe('OAuth Callback Component', () => {
    test('processes OAuth callback and redirects to dashboard on success', async () => {
      // Mock successful OAuth callback
      authService.handleOAuthCallback.mockResolvedValue({
        user: { id: '123', email: 'test@example.com' },
        token: 'test_token',
        refreshToken: 'test_refresh_token'
      });
      
      render(
        <BrowserRouter>
          <AuthProvider>
            <OAuthCallback />
          </AuthProvider>
        </BrowserRouter>
      );
      
      // Should show loading state
      expect(screen.getByText('Completing authentication...')).toBeInTheDocument();
      
      await waitFor(() => {
        expect(authService.handleOAuthCallback).toHaveBeenCalledWith('google', 'test_code');
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      });
    });

    test('shows error and redirects to login on failure', async () => {
      // Mock failed OAuth callback
      authService.handleOAuthCallback.mockRejectedValue(new Error('Authentication failed'));
      
      render(
        <BrowserRouter>
          <AuthProvider>
            <OAuthCallback />
          </AuthProvider>
        </BrowserRouter>
      );
      
      await waitFor(() => {
        expect(screen.getByText('Authentication failed')).toBeInTheDocument();
      });
      
      // Wait for redirect timeout
      jest.advanceTimersByTime(3000);
      
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });
  });
});
import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBrandingTheme } from '../context/BrandingThemeContext';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Avatar,
  Button,
  Tooltip,
  MenuItem,
  Link,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationCenter from './NotificationCenter';

const pages = [
  { name: 'Features', path: '/#features' },
  { name: 'Resources', path: '/#resources' },
];

const appPages = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Evidence', path: '/evidence' },
  { name: 'Scoring', path: '/scoring' },
  { name: 'Assessment', path: '/assessment' },
  { name: 'Collaboration', path: '/collaboration' },
  { name: 'Reports', path: '/reports' },
  { name: 'Resources', path: '/resources' },
  { name: 'Help', path: '/help' },
];
const settings = [
  { name: 'Profile', path: '/profile' },
  { name: 'Logout', path: null } // null path for logout action
];

function Header() {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const { isAuthenticated, user, logout } = useAuth();
  const { brandingData } = useBrandingTheme();
  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  
  const handleMenuItemClick = (path) => {
    handleCloseUserMenu();
    if (path) {
      navigate(path);
    } else {
      // Handle logout
      logout();
      navigate('/');
    }
  };

  return (
    <AppBar position="static" color="primary">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {brandingData?.logo_url ? (
            <Box
              component="img"
              src={brandingData.logo_url}
              alt="Organization Logo"
              sx={{
                display: { xs: 'none', md: 'flex' },
                mr: 1,
                height: 40,
                width: 'auto',
                maxWidth: 120,
              }}
            />
          ) : (
            <AssessmentIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          )}
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            {brandingData?.organization_name || 'QUALISTAT AUDITOR'}
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              {isAuthenticated ? (
                // Show app navigation when logged in
                appPages.map((page) => (
                  <MenuItem key={page.name} onClick={handleCloseNavMenu}>
                    <Link
                      component={RouterLink}
                      to={page.path}
                      sx={{ textDecoration: 'none', color: 'text.primary' }}
                    >
                      <Typography textAlign="center">{page.name}</Typography>
                    </Link>
                  </MenuItem>
                ))
              ) : (
                // Show marketing pages when logged out
                pages.map((page) => (
                  <MenuItem key={page.name} onClick={handleCloseNavMenu}>
                    <Link
                      component={RouterLink}
                      to={page.path}
                      sx={{ textDecoration: 'none', color: 'text.primary' }}
                    >
                      <Typography textAlign="center">{page.name}</Typography>
                    </Link>
                  </MenuItem>
                ))
              )}
            </Menu>
          </Box>
          {brandingData?.logo_url ? (
            <Box
              component="img"
              src={brandingData.logo_url}
              alt="Organization Logo"
              sx={{
                display: { xs: 'flex', md: 'none' },
                mr: 1,
                height: 32,
                width: 'auto',
                maxWidth: 100,
              }}
            />
          ) : (
            <AssessmentIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
          )}
          <Typography
            variant="h5"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            {brandingData?.organization_name ? brandingData.organization_name.split(' ')[0] : 'QUALISTAT'}
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {isAuthenticated ? (
              // Show app navigation when logged in
              appPages.map((page) => (
                <Button
                  key={page.name}
                  component={RouterLink}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  sx={{ my: 2, color: 'white', display: 'block' }}
                >
                  {page.name}
                </Button>
              ))
            ) : (
              // Show marketing pages when logged out
              pages.map((page) => (
                <Button
                  key={page.name}
                  component={RouterLink}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  sx={{ my: 2, color: 'white', display: 'block' }}
                >
                  {page.name}
                </Button>
              ))
            )}
          </Box>

          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
            {isAuthenticated ? (
              <>
                {/* Notification Center */}
                <NotificationCenter />
                
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, ml: 1 }}>
                    <Avatar 
                      alt={user?.firstName ? `${user.firstName} ${user.lastName}` : 'User'} 
                      src={user?.avatarUrl || undefined}
                      sx={{ bgcolor: 'secondary.main' }}
                    >
                      {user?.firstName ? user.firstName[0] + (user.lastName ? user.lastName[0] : '') : 'U'}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  {settings.map((setting) => (
                    <MenuItem 
                      key={setting.name} 
                      onClick={() => handleMenuItemClick(setting.path)}
                    >
                      <Typography textAlign="center">{setting.name}</Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </>
            ) : (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="outlined"
                  sx={{ color: 'white', borderColor: 'white' }}
                >
                  Login
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  color="secondary"
                >
                  Sign Up
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
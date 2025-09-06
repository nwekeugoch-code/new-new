import React, { useState, useEffect, useCallback } from 'react';
import {
  Badge,
  Box,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  Divider,
  Button,
  Tabs,
  Tab,
  CircularProgress
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CommentIcon from '@mui/icons-material/Comment';
import UpdateIcon from '@mui/icons-material/Update';
import { useAuth } from '../context/AuthContext';
import { collaborationService } from '../services';

const NotificationCenter = () => {
  const { isAuthenticated, user } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch notifications on component mount and when user changes
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchNotifications();
      
      // Set up socket connection for real-time notifications
      const setupSocketConnection = async () => {
        try {
          await collaborationService.connectToNotifications();
          
          // Listen for new notifications
          collaborationService.onNewNotification((notification) => {
            setNotifications(prev => [notification, ...prev]);
            setUnreadCount(prev => prev + 1);
          });
        } catch (error) {
          console.error('Failed to connect to notification service:', error);
        }
      };
      
      setupSocketConnection();
      
      // Clean up socket connection on unmount
      return () => {
        collaborationService.disconnectFromNotifications();
      };
    }
  }, [isAuthenticated, user]);

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    try {
      const response = await collaborationService.getNotifications();
      setNotifications(response.notifications || []);
      setUnreadCount(response.notifications.filter(n => !n.read).length || 0);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleNotificationClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleMarkAllAsRead = async () => {
    try {
      await collaborationService.markAllNotificationsAsRead();
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, read: true }))
      );
      setUnreadCount(0);
    } catch (error) {
      console.error('Failed to mark notifications as read:', error);
    }
  };

  const handleNotificationRead = async (notificationId) => {
    try {
      await collaborationService.markNotificationAsRead(notificationId);
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, read: true } 
            : notification
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'mention':
        return <PersonIcon color="primary" />;
      case 'task':
        return <AssignmentIcon color="secondary" />;
      case 'comment':
        return <CommentIcon color="action" />;
      case 'update':
        return <UpdateIcon color="info" />;
      default:
        return <NotificationsIcon color="default" />;
    }
  };

  const getFilteredNotifications = () => {
    if (tabValue === 0) return notifications; // All notifications
    if (tabValue === 1) return notifications.filter(n => !n.read); // Unread
    return []; // Default empty array
  };

  const open = Boolean(anchorEl);
  const id = open ? 'notification-popover' : undefined;

  if (!isAuthenticated) return null;

  return (
    <>
      <IconButton
        size="large"
        aria-label="show notifications"
        color="inherit"
        onClick={handleNotificationClick}
      >
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: { width: 360, maxHeight: 500 }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Notifications</Typography>
          {unreadCount > 0 && (
            <Button size="small" onClick={handleMarkAllAsRead}>
              Mark all as read
            </Button>
          )}
        </Box>
        <Divider />
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="notification tabs">
            <Tab label="All" />
            <Tab label={`Unread (${unreadCount})`} />
          </Tabs>
        </Box>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
            <CircularProgress size={24} />
          </Box>
        ) : (
          <List sx={{ p: 0, maxHeight: 350, overflow: 'auto' }}>
            {getFilteredNotifications().length > 0 ? (
              getFilteredNotifications().map((notification) => (
                <React.Fragment key={notification.id}>
                  <ListItem 
                    alignItems="flex-start" 
                    sx={{
                      bgcolor: notification.read ? 'inherit' : 'action.hover',
                      '&:hover': { bgcolor: 'action.selected' }
                    }}
                    onClick={() => {
                      if (!notification.read) {
                        handleNotificationRead(notification.id);
                      }
                      // Handle navigation or action based on notification type
                      if (notification.link) {
                        window.location.href = notification.link;
                        handleClose();
                      }
                    }}
                    button
                  >
                    <ListItemAvatar>
                      <Avatar>
                        {getNotificationIcon(notification.type)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography 
                          variant="subtitle2" 
                          sx={{ fontWeight: notification.read ? 'normal' : 'bold' }}
                        >
                          {notification.title}
                        </Typography>
                      }
                      secondary={
                        <>
                          <Typography
                            variant="body2"
                            color="text.primary"
                            component="span"
                          >
                            {notification.message}
                          </Typography>
                          <Typography variant="caption" display="block" color="text.secondary">
                            {new Date(notification.createdAt).toLocaleString()}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                </React.Fragment>
              ))
            ) : (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="text.secondary">
                  No notifications to display
                </Typography>
              </Box>
            )}
          </List>
        )}
        <Divider />
        <Box sx={{ p: 1, display: 'flex', justifyContent: 'center' }}>
          <Button size="small" onClick={fetchNotifications}>
            Refresh
          </Button>
        </Box>
      </Popover>
    </>
  );
};

export default NotificationCenter;
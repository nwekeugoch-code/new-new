import { useState, useEffect, useCallback, useRef } from 'react';
import realtimeService from '../services/realtimeService';
import { authService } from '../services/authService';

// Hook for real-time assessment collaboration
export const useAssessmentRealtime = (assessmentId) => {
  const [isConnected, setIsConnected] = useState(false);
  const [collaborators, setCollaborators] = useState([]);
  const [realtimeUpdates, setRealtimeUpdates] = useState([]);
  const [messages, setMessages] = useState([]);
  const subscriptionsRef = useRef([]);

  const handleRealtimeUpdate = useCallback((update) => {
    setRealtimeUpdates(prev => [update, ...prev.slice(0, 49)]); // Keep last 50 updates
    
    // Handle different types of updates
    switch (update.type) {
      case 'presence_sync':
      case 'user_joined':
      case 'user_left':
        // Update collaborators list
        const presenceData = update.data;
        if (presenceData) {
          const activeUsers = Object.values(presenceData).flat();
          setCollaborators(activeUsers);
        }
        break;
      case 'broadcast_message':
        setMessages(prev => [update.data, ...prev.slice(0, 99)]); // Keep last 100 messages
        break;
      default:
        break;
    }
  }, []);

  const connectToAssessment = useCallback(async () => {
    if (!assessmentId || isConnected) return;

    try {
      await realtimeService.initialize();
      
      // Subscribe to assessment changes
      const assessmentSub = realtimeService.subscribeToAssessmentChanges(
        assessmentId,
        handleRealtimeUpdate
      );
      
      // Subscribe to evidence changes
      const evidenceSub = realtimeService.subscribeToEvidenceChanges(
        assessmentId,
        handleRealtimeUpdate
      );
      
      // Subscribe to collaboration
      const collaborationSub = realtimeService.subscribeToCollaboration(
        assessmentId,
        handleRealtimeUpdate
      );
      
      // Subscribe to broadcast messages
      realtimeService.subscribeToBroadcast(assessmentId, handleRealtimeUpdate);
      
      // Track user presence
      await realtimeService.trackPresence(assessmentId);
      
      subscriptionsRef.current = [assessmentSub, evidenceSub, collaborationSub];
      setIsConnected(true);
      
      console.log('Connected to real-time assessment:', assessmentId);
    } catch (error) {
      console.error('Error connecting to real-time assessment:', error);
      setIsConnected(false);
    }
  }, [assessmentId, isConnected, handleRealtimeUpdate]);

  const disconnectFromAssessment = useCallback(async () => {
    if (!isConnected) return;

    try {
      // Stop tracking presence
      await realtimeService.stopTrackingPresence(assessmentId);
      
      // Unsubscribe from all subscriptions
      subscriptionsRef.current.forEach(sub => {
        if (sub) realtimeService.unsubscribe(sub);
      });
      
      subscriptionsRef.current = [];
      setIsConnected(false);
      setCollaborators([]);
      
      console.log('Disconnected from real-time assessment:', assessmentId);
    } catch (error) {
      console.error('Error disconnecting from real-time assessment:', error);
    }
  }, [assessmentId, isConnected]);

  const sendMessage = useCallback(async (message) => {
    if (!isConnected || !message.trim()) return;

    try {
      await realtimeService.sendMessage(assessmentId, message);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }, [assessmentId, isConnected]);

  // Auto-connect when assessment ID changes
  useEffect(() => {
    if (assessmentId) {
      connectToAssessment();
    }
    
    return () => {
      disconnectFromAssessment();
    };
  }, [assessmentId, connectToAssessment, disconnectFromAssessment]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnectFromAssessment();
    };
  }, [disconnectFromAssessment]);

  return {
    isConnected,
    collaborators,
    realtimeUpdates,
    messages,
    sendMessage,
    connectToAssessment,
    disconnectFromAssessment
  };
};

// Hook for real-time evidence updates
export const useEvidenceRealtime = (assessmentId) => {
  const [evidenceUpdates, setEvidenceUpdates] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const subscriptionRef = useRef(null);

  const handleEvidenceUpdate = useCallback((update) => {
    if (update.type === 'evidence_update') {
      setEvidenceUpdates(prev => [update, ...prev.slice(0, 19)]); // Keep last 20 updates
    }
  }, []);

  const subscribeToEvidence = useCallback(async () => {
    if (!assessmentId || isSubscribed) return;

    try {
      const subscription = realtimeService.subscribeToEvidenceChanges(
        assessmentId,
        handleEvidenceUpdate
      );
      
      subscriptionRef.current = subscription;
      setIsSubscribed(true);
    } catch (error) {
      console.error('Error subscribing to evidence updates:', error);
    }
  }, [assessmentId, isSubscribed, handleEvidenceUpdate]);

  const unsubscribeFromEvidence = useCallback(() => {
    if (subscriptionRef.current) {
      realtimeService.unsubscribe(subscriptionRef.current);
      subscriptionRef.current = null;
      setIsSubscribed(false);
      setEvidenceUpdates([]);
    }
  }, []);

  useEffect(() => {
    if (assessmentId) {
      subscribeToEvidence();
    }
    
    return unsubscribeFromEvidence;
  }, [assessmentId, subscribeToEvidence, unsubscribeFromEvidence]);

  return {
    evidenceUpdates,
    isSubscribed,
    subscribeToEvidence,
    unsubscribeFromEvidence
  };
};

// Hook for real-time report status updates
export const useReportRealtime = (reportId) => {
  const [reportStatus, setReportStatus] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const subscriptionRef = useRef(null);

  const handleReportUpdate = useCallback((update) => {
    if (update.type === 'report_status_update') {
      setReportStatus(update.data);
    }
  }, []);

  const subscribeToReport = useCallback(async () => {
    if (!reportId || isSubscribed) return;

    try {
      const subscription = realtimeService.subscribeToReportStatus(
        reportId,
        handleReportUpdate
      );
      
      subscriptionRef.current = subscription;
      setIsSubscribed(true);
    } catch (error) {
      console.error('Error subscribing to report updates:', error);
    }
  }, [reportId, isSubscribed, handleReportUpdate]);

  const unsubscribeFromReport = useCallback(() => {
    if (subscriptionRef.current) {
      realtimeService.unsubscribe(subscriptionRef.current);
      subscriptionRef.current = null;
      setIsSubscribed(false);
      setReportStatus(null);
    }
  }, []);

  useEffect(() => {
    if (reportId) {
      subscribeToReport();
    }
    
    return unsubscribeFromReport;
  }, [reportId, subscribeToReport, unsubscribeFromReport]);

  return {
    reportStatus,
    isSubscribed,
    subscribeToReport,
    unsubscribeFromReport
  };
};

// Hook for user presence tracking
export const usePresence = (assessmentId) => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  const startTracking = useCallback(async (userInfo = {}) => {
    if (!assessmentId || isTracking) return;

    try {
      const user = await authService.getCurrentUser();
      if (!user) return;

      setCurrentUser(user);
      await realtimeService.trackPresence(assessmentId, userInfo);
      setIsTracking(true);
    } catch (error) {
      console.error('Error starting presence tracking:', error);
    }
  }, [assessmentId, isTracking]);

  const stopTracking = useCallback(async () => {
    if (!isTracking) return;

    try {
      await realtimeService.stopTrackingPresence(assessmentId);
      setIsTracking(false);
      setOnlineUsers([]);
    } catch (error) {
      console.error('Error stopping presence tracking:', error);
    }
  }, [assessmentId, isTracking]);

  const handlePresenceUpdate = useCallback((update) => {
    switch (update.type) {
      case 'presence_sync':
        const allUsers = Object.values(update.data).flat();
        setOnlineUsers(allUsers);
        break;
      case 'user_joined':
        setOnlineUsers(prev => [...prev, ...update.data.presences]);
        break;
      case 'user_left':
        setOnlineUsers(prev => 
          prev.filter(user => 
            !update.data.presences.some(leftUser => leftUser.user_id === user.user_id)
          )
        );
        break;
      default:
        break;
    }
  }, []);

  useEffect(() => {
    if (assessmentId) {
      // Subscribe to collaboration to get presence updates
      const subscription = realtimeService.subscribeToCollaboration(
        assessmentId,
        handlePresenceUpdate
      );
      
      return () => {
        if (subscription) {
          realtimeService.unsubscribe(subscription);
        }
      };
    }
  }, [assessmentId, handlePresenceUpdate]);

  return {
    onlineUsers,
    currentUser,
    isTracking,
    startTracking,
    stopTracking
  };
};

// General real-time connection hook
export const useRealtimeConnection = () => {
  const [connectionStatus, setConnectionStatus] = useState({
    isConnected: false,
    activeSubscriptions: 0,
    subscriptions: []
  });

  const updateConnectionStatus = useCallback(() => {
    const status = realtimeService.getConnectionStatus();
    setConnectionStatus(status);
  }, []);

  const initializeConnection = useCallback(async () => {
    try {
      await realtimeService.initialize();
      updateConnectionStatus();
    } catch (error) {
      console.error('Error initializing real-time connection:', error);
    }
  }, [updateConnectionStatus]);

  const disconnectAll = useCallback(() => {
    realtimeService.unsubscribeAll();
    updateConnectionStatus();
  }, [updateConnectionStatus]);

  useEffect(() => {
    // Update status periodically
    const interval = setInterval(updateConnectionStatus, 5000);
    return () => clearInterval(interval);
  }, [updateConnectionStatus]);

  return {
    connectionStatus,
    initializeConnection,
    disconnectAll,
    updateConnectionStatus
  };
};
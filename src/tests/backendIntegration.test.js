// Backend Integration Test Suite
// This file contains tests to verify Supabase backend integration
// Run these tests to ensure all services are working correctly

import { authService } from '../services/authService';
import databaseService from '../services/databaseService';
import reportService from '../services/reportService';
import realtimeService from '../services/realtimeService';
import { supabase } from '../config/supabase';

// Test configuration
const TEST_CONFIG = {
  testUser: {
    email: 'test@example.com',
    password: 'testpassword123',
    fullName: 'Test User'
  },
  testAssessment: {
    title: 'Test Assessment',
    organization_name: 'Test Organization',
    description: 'Integration test assessment'
  }
};

// Utility function to log test results
const logTestResult = (testName, success, error = null) => {
  const status = success ? '✅ PASS' : '❌ FAIL';
  console.log(`${status} ${testName}`);
  if (error) {
    console.error(`   Error: ${error.message}`);
  }
};

// Test Supabase Connection
export const testSupabaseConnection = async () => {
  console.log('\n🔗 Testing Supabase Connection...');
  
  try {
    const { data, error } = await supabase.from('quality_statements').select('count').limit(1);
    
    if (error) throw error;
    
    logTestResult('Supabase connection', true);
    return true;
  } catch (error) {
    logTestResult('Supabase connection', false, error);
    return false;
  }
};

// Test Authentication Service
export const testAuthenticationService = async () => {
  console.log('\n🔐 Testing Authentication Service...');
  
  try {
    // Test sign up (if user doesn't exist)
    let signUpResult;
    try {
      signUpResult = await authService.signUp(
        TEST_CONFIG.testUser.email,
        TEST_CONFIG.testUser.password,
        { full_name: TEST_CONFIG.testUser.fullName }
      );
      logTestResult('User sign up', true);
    } catch (error) {
      if (error.message.includes('already registered')) {
        logTestResult('User sign up (already exists)', true);
      } else {
        throw error;
      }
    }
    
    // Test sign in
    const signInResult = await authService.login(
      TEST_CONFIG.testUser.email,
      TEST_CONFIG.testUser.password
    );
    logTestResult('User sign in', !!signInResult.user);
    
    // Test get current user
    const currentUser = await authService.getCurrentUser();
    logTestResult('Get current user', !!currentUser);
    
    // Test authentication status
    const isAuthenticated = await authService.isAuthenticated();
    logTestResult('Authentication status check', isAuthenticated);
    
    return true;
  } catch (error) {
    logTestResult('Authentication service', false, error);
    return false;
  }
};

// Test Database Service
export const testDatabaseService = async () => {
  console.log('\n🗄️ Testing Database Service...');
  
  try {
    // Test quality statements retrieval
    const qualityStatements = await databaseService.getQualityStatements();
    logTestResult('Get quality statements', qualityStatements.length > 0);
    
    // Test user profile operations
    const currentUser = await authService.getCurrentUser();
    if (currentUser) {
      const userProfile = await databaseService.getUserProfile(currentUser.id);
      logTestResult('Get user profile', !!userProfile);
      
      // Test profile update
      const updateResult = await databaseService.updateUserProfile(currentUser.id, {
        full_name: 'Updated Test User'
      });
      logTestResult('Update user profile', !!updateResult);
    }
    
    // Test assessment creation
    const newAssessment = await databaseService.createAssessment(TEST_CONFIG.testAssessment);
    logTestResult('Create assessment', !!newAssessment.id);
    
    // Test assessment retrieval
    const retrievedAssessment = await databaseService.getAssessment(newAssessment.id);
    logTestResult('Get assessment', !!retrievedAssessment);
    
    // Test assessment response creation
    if (qualityStatements.length > 0) {
      const responseData = {
        assessment_id: newAssessment.id,
        quality_statement_id: qualityStatements[0].id,
        score: 3,
        rationale: 'Test rationale',
        key_findings: 'Test findings'
      };
      
      const response = await databaseService.upsertAssessmentResponse(responseData);
      logTestResult('Create assessment response', !!response);
      
      // Test get assessment responses
      const responses = await databaseService.getAssessmentResponses(newAssessment.id);
      logTestResult('Get assessment responses', responses.length > 0);
    }
    
    // Test assessment cleanup
    await databaseService.deleteAssessment(newAssessment.id);
    logTestResult('Delete assessment', true);
    
    return true;
  } catch (error) {
    logTestResult('Database service', false, error);
    return false;
  }
};

// Test Report Service
export const testReportService = async () => {
  console.log('\n📊 Testing Report Service...');
  
  try {
    // Create a test assessment for report generation
    const testAssessment = await databaseService.createAssessment(TEST_CONFIG.testAssessment);
    
    // Test report generation
    const reportConfig = {
      assessmentId: testAssessment.id,
      title: 'Test Report',
      includeEvidence: true,
      format: 'pdf'
    };
    
    const generatedReport = await reportService.generateReport(reportConfig);
    logTestResult('Generate report', !!generatedReport.id);
    
    // Test get reports
    const reports = await reportService.getReports();
    logTestResult('Get reports', reports.length > 0);
    
    // Test get report by ID
    const retrievedReport = await reportService.getReportById(generatedReport.id);
    logTestResult('Get report by ID', !!retrievedReport);
    
    // Test report templates
    const templates = await reportService.getReportTemplates();
    logTestResult('Get report templates', Array.isArray(templates));
    
    // Test report preview
    const preview = await reportService.previewReport(reportConfig);
    logTestResult('Preview report', !!preview.success);
    
    // Cleanup
    await reportService.deleteReport(generatedReport.id);
    await databaseService.deleteAssessment(testAssessment.id);
    logTestResult('Report cleanup', true);
    
    return true;
  } catch (error) {
    logTestResult('Report service', false, error);
    return false;
  }
};

// Test Real-time Service
export const testRealtimeService = async () => {
  console.log('\n⚡ Testing Real-time Service...');
  
  try {
    // Test initialization
    await realtimeService.initialize();
    logTestResult('Real-time service initialization', true);
    
    // Test connection status
    const status = realtimeService.getConnectionStatus();
    logTestResult('Get connection status', typeof status === 'object');
    
    // Create test assessment for real-time testing
    const testAssessment = await databaseService.createAssessment({
      ...TEST_CONFIG.testAssessment,
      title: 'Real-time Test Assessment'
    });
    
    // Test subscription setup (without actual real-time events)
    let subscriptionCreated = false;
    try {
      const subscription = realtimeService.subscribeToAssessmentChanges(
        testAssessment.id,
        (update) => {
          console.log('Real-time update received:', update.type);
        }
      );
      subscriptionCreated = !!subscription;
      
      // Test unsubscribe
      if (subscription) {
        realtimeService.unsubscribe(subscription);
      }
    } catch (error) {
      console.warn('Real-time subscription test skipped:', error.message);
    }
    
    logTestResult('Real-time subscription management', subscriptionCreated);
    
    // Cleanup
    await databaseService.deleteAssessment(testAssessment.id);
    
    return true;
  } catch (error) {
    logTestResult('Real-time service', false, error);
    return false;
  }
};

// Test File Storage
export const testFileStorage = async () => {
  console.log('\n📁 Testing File Storage...');
  
  try {
    // Create a test file
    const testFileContent = 'This is a test file for integration testing';
    const testFile = new Blob([testFileContent], { type: 'text/plain' });
    const fileName = `test-file-${Date.now()}.txt`;
    
    // Test file upload
    const uploadResult = await databaseService.uploadFile('evidence', fileName, testFile);
    logTestResult('File upload', !!uploadResult);
    
    // Test get file URL
    const fileUrl = await databaseService.getFileUrl('evidence', fileName);
    logTestResult('Get file URL', !!fileUrl);
    
    // Test file deletion
    const deleteResult = await databaseService.deleteFile('evidence', fileName);
    logTestResult('File deletion', !!deleteResult);
    
    return true;
  } catch (error) {
    logTestResult('File storage', false, error);
    return false;
  }
};

// Test Data Flow Integration
export const testDataFlowIntegration = async () => {
  console.log('\n🔄 Testing Complete Data Flow...');
  
  try {
    // 1. Create assessment
    const assessment = await databaseService.createAssessment({
      ...TEST_CONFIG.testAssessment,
      title: 'Data Flow Test Assessment'
    });
    
    // 2. Get quality statements
    const qualityStatements = await databaseService.getQualityStatements();
    
    // 3. Create assessment responses
    const responses = [];
    for (let i = 0; i < Math.min(3, qualityStatements.length); i++) {
      const response = await databaseService.upsertAssessmentResponse({
        assessment_id: assessment.id,
        quality_statement_id: qualityStatements[i].id,
        score: Math.floor(Math.random() * 4) + 1,
        rationale: `Test rationale ${i + 1}`,
        key_findings: `Test findings ${i + 1}`
      });
      responses.push(response);
    }
    
    // 4. Create evidence
    const evidenceFile = new Blob(['Test evidence content'], { type: 'text/plain' });
    const evidenceFileName = `evidence-${Date.now()}.txt`;
    
    const fileUpload = await databaseService.uploadFile('evidence', evidenceFileName, evidenceFile);
    const fileUrl = await databaseService.getFileUrl('evidence', evidenceFileName);
    
    const evidence = await databaseService.createEvidence({
      assessment_id: assessment.id,
      quality_statement_id: qualityStatements[0].id,
      title: 'Test Evidence',
      description: 'Test evidence description',
      file_url: fileUrl,
      file_name: evidenceFileName
    });
    
    // 5. Generate report
    const report = await reportService.generateReport({
      assessmentId: assessment.id,
      title: 'Data Flow Test Report',
      includeEvidence: true
    });
    
    // 6. Verify data integrity
    const retrievedAssessment = await databaseService.getAssessment(assessment.id);
    const retrievedResponses = await databaseService.getAssessmentResponses(assessment.id);
    const retrievedEvidence = await databaseService.getEvidence(assessment.id);
    const retrievedReport = await reportService.getReportById(report.id);
    
    const dataIntegrityCheck = 
      retrievedAssessment.id === assessment.id &&
      retrievedResponses.length === responses.length &&
      retrievedEvidence.length > 0 &&
      retrievedReport.id === report.id;
    
    logTestResult('Complete data flow integration', dataIntegrityCheck);
    
    // Cleanup
    await reportService.deleteReport(report.id);
    await databaseService.deleteFile('evidence', evidenceFileName);
    await databaseService.deleteAssessment(assessment.id);
    
    return dataIntegrityCheck;
  } catch (error) {
    logTestResult('Data flow integration', false, error);
    return false;
  }
};

// Run all tests
export const runAllTests = async () => {
  console.log('🧪 Starting Backend Integration Tests...');
  console.log('=' .repeat(50));
  
  const testResults = {
    connection: await testSupabaseConnection(),
    authentication: await testAuthenticationService(),
    database: await testDatabaseService(),
    reports: await testReportService(),
    realtime: await testRealtimeService(),
    fileStorage: await testFileStorage(),
    dataFlow: await testDataFlowIntegration()
  };
  
  console.log('\n' + '=' .repeat(50));
  console.log('📋 Test Summary:');
  
  const passedTests = Object.values(testResults).filter(result => result).length;
  const totalTests = Object.keys(testResults).length;
  
  Object.entries(testResults).forEach(([testName, passed]) => {
    const status = passed ? '✅' : '❌';
    console.log(`${status} ${testName.charAt(0).toUpperCase() + testName.slice(1)} Tests`);
  });
  
  console.log(`\n🎯 Overall Result: ${passedTests}/${totalTests} tests passed`);
  
  if (passedTests === totalTests) {
    console.log('🎉 All backend integration tests passed! Your Supabase backend is ready.');
  } else {
    console.log('⚠️  Some tests failed. Please check the error messages above and ensure:');
    console.log('   - Supabase project is properly configured');
    console.log('   - Environment variables are set correctly');
    console.log('   - Database schema has been applied');
    console.log('   - Storage buckets are created');
  }
  
  return testResults;
};

// Export individual test functions for selective testing
export default {
  runAllTests,
  testSupabaseConnection,
  testAuthenticationService,
  testDatabaseService,
  testReportService,
  testRealtimeService,
  testFileStorage,
  testDataFlowIntegration
};
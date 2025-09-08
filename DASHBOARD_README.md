# Clinical Research Project Manager Dashboard

## Overview
A comprehensive dashboard for managing clinical trials and research sites, designed specifically for Clinical Research Project Managers at Cancer Trials Ireland.

## Features

### 🏥 Trial Management
- **Create/View/Edit Trials**: Complete trial lifecycle management
- **Trial Information**: Title, protocol, description, phase, status, cancer type
- **Study Details**: Principal investigator, sponsor, study design, endpoints
- **Patient Enrollment**: Target vs. current enrollment tracking with progress visualization
- **Timeline Management**: Start date, end date, estimated duration
- **Budget Tracking**: Budget allocation and tracking
- **Eligibility Criteria**: Inclusion and exclusion criteria management
- **Document Management**: Protocol documents, consent forms, amendments

### 🏢 Site Management  
- **Create/View/Edit Sites**: Research facility management
- **Site Information**: Name, location, address, contact details
- **Capabilities**: Research capabilities (Phase I-IV, therapies, specializations)
- **Certifications**: GCP, ISO, FDA readiness, accreditations
- **Patient Capacity**: Maximum capacity vs. current patient count
- **Active/Inactive Status**: Site status management

### 🔗 Trial-Site Associations
- **Site Assignment**: Associate multiple sites with trials
- **Patient Targets**: Set enrollment targets per site
- **Site-Specific PI**: Principal investigator per site
- **Study Coordinators**: Multiple coordinators per site
- **Status Tracking**: Pending, Approved, Active, Suspended, Completed
- **Progress Monitoring**: Individual site enrollment progress
- **Notes**: Additional site-specific information

### 📊 Dashboard Overview
- **Key Statistics**: Total trials, active trials, sites, enrolled patients
- **Enrollment Progress**: Average enrollment rates across trials
- **Quick Actions**: Easy access to create trials and sites
- **Recent Activity**: Live activity feed of trial updates
- **Visual Progress**: Progress bars and charts for enrollment tracking

## Navigation
- **Dashboard Home**: `/dashboard` - Overview and statistics
- **Trial Management**: 
  - List: `/dashboard/trials`
  - Create: `/dashboard/trials/new`
  - View: `/dashboard/trials/:id`
  - Edit: `/dashboard/trials/:id/edit`
- **Site Management**:
  - List: `/dashboard/sites`
  - Create: `/dashboard/sites/new`
  - Edit: `/dashboard/sites/:id/edit`

## Technology Stack
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM v7
- **State Management**: React Context (Auth)
- **Data**: Mock service layer (ready for API integration)

## Key Components

### Data Models
- `Trial`: Complete trial information with enrollment tracking
- `Site`: Research facility with capabilities and certifications
- `TrialSiteAssociation`: Links trials to sites with specific targets
- `DashboardStats`: Aggregated statistics for overview

### Forms
- `TrialForm`: Comprehensive trial creation/editing
- `SiteForm`: Site registration and management
- `TrialSiteAssociation`: Dynamic site assignment to trials

### Pages
- `PMPortalPage`: Main overview with statistics
- `TrialsListPage`: Filterable, sortable trial listing
- `SitesListPage`: Site grid with search and filters
- `TrialDetailViewPage`: Comprehensive trial view with site associations

## Mock Data
The application includes realistic mock data:
- **3 Sample Trials**: Phase I-III trials across different cancer types
- **4 Sample Sites**: Irish research institutions with varying capabilities
- **5 Site Associations**: Realistic trial-site relationships
- **Complete Metadata**: Realistic dates, enrollment numbers, contact information

## Features in Detail

### Trial Management
- **Phase Tracking**: Phase I-IV with color-coded badges
- **Status Management**: Planning → Recruiting → Active → Completed flow
- **Multi-endpoint Studies**: Primary and secondary endpoints
- **Comprehensive Criteria**: Detailed inclusion/exclusion criteria
- **Budget Management**: Financial tracking with currency formatting
- **Image Support**: Trial images for visual identification

### Site Management
- **Capability Matching**: 18+ predefined research capabilities
- **Certification Tracking**: 9+ standard certifications
- **Capacity Management**: Patient load vs. capacity monitoring
- **Geographic Organization**: Location-based filtering
- **Contact Management**: Complete contact information per site

### Association Management
- **Multi-site Trials**: One trial can have multiple sites
- **Flexible Targets**: Different enrollment targets per site
- **Site-specific Personnel**: Different PIs and coordinators per site
- **Status Workflows**: Independent status tracking per association
- **Progress Visualization**: Real-time enrollment progress bars

### User Experience
- **Responsive Design**: Mobile-first, fully responsive layout
- **Search & Filters**: Comprehensive search across all entities
- **Sortable Tables**: Click-to-sort functionality
- **Visual Progress**: Progress bars, charts, and statistics
- **Intuitive Navigation**: Breadcrumbs and clear navigation paths
- **Loading States**: Proper loading and error handling
- **Confirmation Dialogs**: Safe deletion with confirmations

## Getting Started
1. Navigate to `/dashboard` in the application
2. Explore the overview dashboard with statistics
3. Use "Trial Management" to create and manage clinical trials
4. Use "Site Management" to register and manage research sites
5. Associate sites with trials in the trial detail view

## Future Enhancements
- **Patient Management**: Individual patient tracking per trial/site
- **Reporting**: Advanced reporting and analytics
- **Notifications**: Email/SMS notifications for key events
- **Document Upload**: File upload for trial documents
- **Audit Trail**: Complete change history tracking
- **API Integration**: Replace mock service with real backend
- **Role-based Access**: Different permissions for different user types
- **Calendar Integration**: Timeline and milestone calendar
- **Export Functionality**: PDF/Excel export of trial data

## Data Validation
- **Required Fields**: Comprehensive validation for all forms
- **Email Validation**: Proper email format validation
- **Date Validation**: Logical date range validation
- **Number Validation**: Positive numbers for counts and budgets
- **Unique Constraints**: Protocol numbers and site names

## Error Handling
- **Form Errors**: Real-time validation with error messages
- **Loading States**: Proper loading indicators
- **Error Pages**: Graceful error handling with navigation
- **Network Errors**: Proper error messaging for API failures
- **404 Handling**: Appropriate not-found pages

The dashboard provides a complete solution for clinical research project management, with intuitive interfaces for all stakeholders involved in clinical trial administration.
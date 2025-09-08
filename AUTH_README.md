# Authentication & Dashboard Access

## Overview
The Clinical Research Dashboard is now protected by role-based authentication. Only users with appropriate permissions can access the dashboard functionality.

## User Roles & Access

### 👤 **Patient** (`patient`)
- **Access**: Patient Portal, Find Trials, Public Pages
- **Restrictions**: Cannot access Clinical Research Dashboard
- **Demo Account**: `patient@example.com` / `demo123`

### 🩺 **Healthcare Professional** (`professional`) 
- **Access**: Professional Portal, Find Trials, Public Pages
- **Restrictions**: Cannot access Clinical Research Dashboard
- **Demo Account**: `dr.johnson@stjames.ie` / `demo123`

### 👩‍💼 **Project Manager** (`project_manager`)
- **Access**: Full Clinical Research Dashboard, All Management Features
- **Permissions**: Create/Edit/Delete Trials, Manage Sites, View All Statistics
- **Demo Account**: `manager@cti.ie` / `demo123` 🔑

### 🔧 **Administrator** (`admin`)
- **Access**: Full System Access including Dashboard
- **Permissions**: All features + system administration
- **Demo Account**: `admin@cti.ie` / `demo123`

## Dashboard Access Requirements

The Clinical Research Dashboard (`/dashboard/*`) requires:
- **Required Roles**: `project_manager` OR `admin`
- **Authentication**: User must be logged in
- **Authorization**: Role-based access control

### Protected Routes
All dashboard routes are protected:
- `/dashboard` - Dashboard Overview
- `/dashboard/trials` - Trial Management
- `/dashboard/trials/new` - Create Trial
- `/dashboard/trials/:id` - View Trial Details
- `/dashboard/trials/:id/edit` - Edit Trial
- `/dashboard/sites` - Site Management  
- `/dashboard/sites/new` - Create Site
- `/dashboard/sites/:id/edit` - Edit Site

## Authentication Flow

### 1. **Unauthenticated Access**
When accessing dashboard without login:
```
User visits /dashboard
→ Redirect to Authentication Required page
→ Show demo account credentials
→ Provide link to sign in
```

### 2. **Unauthorized Access**
When logged in but lacking permissions:
```
Patient/Professional visits /dashboard  
→ Show Access Restricted page
→ Explain required permissions
→ Provide links to appropriate portals
```

### 3. **Authorized Access**
When logged in with correct role:
```
Project Manager/Admin visits /dashboard
→ Full access granted
→ Dashboard loads with all features
```

## Demo Account Usage

### **Project Manager Demo** (Recommended for Testing)
```
Email: manager@cti.ie
Password: demo123
Role: project_manager
Name: Sarah O'Connor
```

**What you can do:**
- ✅ Access full Clinical Research Dashboard
- ✅ Create, edit, delete clinical trials
- ✅ Manage research sites
- ✅ Associate sites with trials
- ✅ View enrollment statistics and progress
- ✅ Manage patient targets and coordinators

### **Quick Login**
1. Click "Sign In" in the top navigation
2. Use credentials: `manager@cti.ie` / `demo123`
3. Dashboard link will appear in navigation
4. Click "Dashboard" or the user menu to access

## Navigation Changes

### **Before Login**
Navigation: `Home | Find Trials | About | Contact | [Sign In]`

### **After Login (Project Manager/Admin)**
Navigation: `Home | Find Trials | Dashboard | About | Contact | [Sarah ▼] [Logout]`

### **After Login (Other Roles)**
Navigation: `Home | Find Trials | About | Contact | [Name ▼] [Logout]`
*(No Dashboard link shown)*

## Security Features

### **Route Protection**
- All dashboard routes wrapped with `<ProtectedRoute>` component
- Real-time role checking
- Automatic redirects for unauthorized access

### **Role-Based Navigation**
- Dashboard link only shown to authorized users
- User menu adapts based on role
- Appropriate portal redirects

### **Access Control Messages**
- Clear error messages for unauthorized access
- Helpful guidance for proper account types
- Demo account credentials prominently displayed

### **Session Management**
- Persistent login state
- Secure logout functionality
- Role validation on every protected route

## Error Handling

### **Authentication Required Page**
- Shown when not logged in
- Displays demo account credentials
- Provides direct link to sign in

### **Access Restricted Page** 
- Shown when logged in but insufficient permissions
- Explains required role level
- Provides links to appropriate portals

### **Role Validation**
- Server-side role checking
- Client-side route protection
- Graceful error handling

## Integration Points

### **Header Component**
- Dynamic navigation based on auth state
- Role-specific user menu options
- Conditional dashboard link display

### **AuthContext** 
- Centralized authentication state
- Demo account management
- Role-based login logic

### **ProtectedRoute Component**
- Reusable route protection
- Customizable access control
- User-friendly error pages

## Development Notes

### **Adding New Protected Routes**
```jsx
<Route path="/new-protected-route" element={
  <ProtectedRoute allowedRoles={['project_manager', 'admin']}>
    <NewComponent />
  </ProtectedRoute>
} />
```

### **Checking User Role in Components**
```jsx
const { user } = useAuth();
const canAccessDashboard = user && ['project_manager', 'admin'].includes(user.role);
```

### **Creating New Demo Accounts**
Add to `demoAccounts` object in `AuthContext.tsx`:
```jsx
'new.user@domain.com': {
  id: 'unique_id',
  email: 'new.user@domain.com', 
  firstName: 'First',
  lastName: 'Last',
  role: 'desired_role'
}
```

The authentication system provides secure, role-based access to the Clinical Research Dashboard while maintaining a user-friendly experience for all user types.
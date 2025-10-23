# Admin Dashboard - Quick Reference

## 🚀 Quick Start

### Access the Dashboard
1. Go to `http://localhost:3000`
2. Click "Sign In"
3. Enter admin email and password
4. Automatically redirected to `/admin/dashboard`

### Test Admin Access
```
Email: loolazoola@gmail.com (if set as admin)
Password: Your password
```

---

## 📁 File Locations

| File | Purpose |
|------|---------|
| `app/admin/dashboard/page.tsx` | Main dashboard page |
| `components/admin/admin-header.tsx` | Dashboard header |
| `components/protected-route.tsx` | Route protection |
| `lib/auth-context.tsx` | Auth with profile |
| `components/auth-modal.tsx` | Auth with redirects |

---

## 🔐 Role-Based Access

### Admin Access
```tsx
<ProtectedRoute requiredRole="admin">
  <AdminDashboard />
</ProtectedRoute>
```

### Super Admin Access
```tsx
<ProtectedRoute requiredRole="super_admin">
  <SuperAdminPanel />
</ProtectedRoute>
```

### Any Authenticated User
```tsx
<ProtectedRoute requiredRole="any">
  <UserDashboard />
</ProtectedRoute>
```

---

## 🎯 Dashboard Features

### Statistics Cards
- **Total Registrations** - All registrations count
- **Confirmed** - Confirmed registrations + percentage
- **Pending Payments** - Awaiting payment count
- **Total Revenue** - Sum of confirmed amounts

### Recent Registrations
- Latest 10 registrations
- User email, package, amount, status
- Status badges with colors
- View button for details

### Quick Actions
- Package Management
- FAQ Management
- Email Templates

---

## 👤 User Profile Display

### Header Shows
- User avatar with initials
- Full name or email
- Role badge (Admin/Super Admin)
- Logout button

### Dropdown Menu
```
User Name
user@example.com
👑 Super Admin / 🔐 Admin
---
Settings (Coming Soon)
---
Logout
```

---

## 🔄 Authentication Flow

### Sign In → Admin
```
1. User signs in with email/password
2. Supabase authenticates
3. Profile fetched from database
4. Role checked
5. If admin → Redirect to /admin/dashboard
6. If user → Redirect to /
```

### Sign Out
```
1. User clicks Logout
2. Supabase signs out
3. Auth context clears
4. Redirect to homepage
```

---

## 📊 Dashboard Data

### Statistics Calculation
```sql
-- Total Registrations
SELECT COUNT(*) FROM registrations

-- Confirmed Registrations
SELECT COUNT(*) FROM registrations WHERE status = 'CONFIRMED'

-- Pending Payments
SELECT COUNT(*) FROM registrations WHERE status = 'AWAITING_PAYMENT'

-- Total Revenue
SELECT SUM(total_amount) FROM registrations WHERE status = 'CONFIRMED'
```

### Recent Registrations
```sql
SELECT 
  id, user_id, package_id, status, total_amount, created_at
FROM registrations
ORDER BY created_at DESC
LIMIT 10
```

---

## 🎨 Component Usage

### Using Protected Route
```tsx
import { ProtectedRoute } from '@/components/protected-route';

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminContent />
    </ProtectedRoute>
  );
}
```

### Using Auth Context
```tsx
import { useAuth } from '@/lib/auth-context';

export function MyComponent() {
  const { user, profile, isAdmin, signOut } = useAuth();
  
  return (
    <div>
      <p>User: {user?.email}</p>
      <p>Role: {profile?.role}</p>
      <p>Is Admin: {isAdmin}</p>
    </div>
  );
}
```

### Using Admin Header
```tsx
import { AdminHeader } from '@/components/admin/admin-header';

export function AdminLayout() {
  return (
    <>
      <AdminHeader />
      <main>Content here</main>
    </>
  );
}
```

---

## 🔍 Status Badges

| Status | Badge | Color |
|--------|-------|-------|
| DRAFT | Draft | Secondary |
| AWAITING_PAYMENT | Awaiting Payment | Outline |
| AWAITING_CONFIRMATION | Awaiting Confirmation | Outline |
| CONFIRMED | Confirmed | Default (Green) |
| PENDING | Pending | Destructive (Red) |
| REJECTED | Rejected | Destructive (Red) |

---

## 📱 Responsive Breakpoints

### Mobile (< 768px)
- Single column stats
- Stacked cards
- Full-width table

### Tablet (768px - 1024px)
- 2-column stats
- Responsive layout
- Scrollable table

### Desktop (> 1024px)
- 4-column stats
- Full layout
- Full-width table

---

## 🛠️ Customization

### Change Dashboard Title
Edit `app/admin/dashboard/page.tsx`:
```tsx
<h2 className="text-3xl font-bold text-gray-900">Your Title</h2>
```

### Add New Stat Card
```tsx
<Card>
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium">New Stat</CardTitle>
    <Icon className="h-4 w-4 text-blue-600" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">{value}</div>
    <p className="text-xs text-gray-500 mt-1">Description</p>
  </CardContent>
</Card>
```

### Change Header Colors
Edit `components/admin/admin-header.tsx`:
```tsx
<div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
  {/* Change colors here */}
</div>
```

---

## 🐛 Common Issues

### Dashboard Not Loading
- Check if user is authenticated
- Verify user has admin role
- Check browser console for errors

### Statistics Not Showing
- Verify registrations table has data
- Check RLS policies
- Check database connection

### Redirect Not Working
- Clear browser cache
- Check profile is being fetched
- Verify role in database

### Header Not Displaying
- Check AdminHeader import
- Verify user profile loaded
- Check CSS styling

---

## 📞 Support

### Check Authentication
```tsx
const { user, profile, isAdmin, loading } = useAuth();
console.log('User:', user?.email);
console.log('Profile:', profile);
console.log('Is Admin:', isAdmin);
console.log('Loading:', loading);
```

### Check Database
```sql
-- Verify user profile
SELECT * FROM public.profiles WHERE id = 'user-id';

-- Verify registrations
SELECT COUNT(*) FROM public.registrations;

-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'registrations';
```

---

## 🎯 Next Steps

1. **Test Dashboard**
   - Sign in as admin
   - Verify statistics display
   - Check recent registrations
   - Test logout

2. **Add Features**
   - Registration detail view
   - Package management
   - FAQ management
   - Email templates

3. **Enhance UI**
   - Add charts/graphs
   - Add filters/search
   - Add export to CSV
   - Add real-time updates

4. **Optimize Performance**
   - Add pagination
   - Add caching
   - Add real-time subscriptions
   - Add loading skeletons

---

## 📚 Related Files

- `ADMIN_DASHBOARD_GUIDE.md` - Full guide
- `ADMIN_SETUP_GUIDE.md` - Setting up admins
- `DATABASE_SCHEMA_DOCUMENTATION.md` - Database schema
- `SRS_RKS3_Event_Web_App_v1.2.md` - Requirements

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Production Ready


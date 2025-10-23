# Supabase Integration - Quick Reference

## 🚀 Quick Start

### Files Created/Modified
```
✅ lib/supabase.ts              - Supabase client
✅ lib/auth-context.tsx         - Auth context & hook
✅ components/auth-modal.tsx    - Sign-in/Sign-up modal
✅ components/header.tsx        - Updated with auth
✅ app/layout.tsx               - Added AuthProvider
✅ .env.local                   - Supabase credentials
```

---

## 🔐 Environment Setup

### `.env.local` (Already Created)
```
NEXT_PUBLIC_SUPABASE_URL=https://brhxqawarrfjraqqdhrx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Note**: This file is in `.gitignore` and won't be committed.

---

## 🔧 Using Auth in Components

### Import and Use
```typescript
'use client';

import { useAuth } from '@/lib/auth-context';

export function MyComponent() {
  const { user, session, loading, signIn, signUp, signOut } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (user) return <div>Welcome, {user.email}</div>;
  return <div>Not signed in</div>;
}
```

### Auth Context API
```typescript
// Current user
user: User | null

// Current session
session: Session | null

// Loading state
loading: boolean

// Sign up
signUp(email: string, password: string): Promise<{ error: Error | null }>

// Sign in
signIn(email: string, password: string): Promise<{ error: Error | null }>

// Sign out
signOut(): Promise<{ error: Error | null }>
```

---

## 🎨 Auth Modal Usage

### In Header (Already Integrated)
```typescript
const [authModalOpen, setAuthModalOpen] = useState(false);
const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

// Open modal
<button onClick={() => {
  setAuthMode('signin');
  setAuthModalOpen(true);
}}>
  Sign In
</button>

// Render modal
<AuthModal
  isOpen={authModalOpen}
  onClose={() => setAuthModalOpen(false)}
  initialMode={authMode}
/>
```

---

## 🧪 Testing Checklist

- [ ] Click "Register" button
- [ ] Fill in email and password
- [ ] Click "Create Account"
- [ ] See success message
- [ ] User email shows in header
- [ ] Click "Sign Out"
- [ ] Verify buttons return to Sign In/Register
- [ ] Refresh page - user should stay signed in
- [ ] Close browser and reopen - user should stay signed in

---

## 🔍 Debugging

### Check Session in Console
```javascript
const { data } = await supabase.auth.getSession();
console.log(data.session);
```

### Check Current User
```javascript
const { data: { user } } = await supabase.auth.getUser();
console.log(user);
```

### Common Issues

| Issue | Solution |
|-------|----------|
| "Missing env vars" | Check `.env.local` exists |
| Modal won't open | Verify `AuthProvider` in layout |
| Sign-in fails | Check email/password are correct |
| Session lost on refresh | Check localStorage is enabled |

---

## 📁 File Locations

```
lib/
├── supabase.ts              ← Supabase client
├── auth-context.tsx         ← Auth context & useAuth hook
└── utils.ts

components/
├── auth-modal.tsx           ← Sign-in/Sign-up modal
├── header.tsx               ← Updated with auth
└── ...

app/
├── layout.tsx               ← AuthProvider wrapper
└── ...

.env.local                   ← Credentials (not committed)
```

---

## 🎯 Current Status

✅ Supabase client configured
✅ Authentication system implemented
✅ Auth modal created
✅ Header integrated
✅ Layout wrapped with provider
✅ Build successful
✅ Dev server running

---

## 📞 Next Steps

1. Test sign-up flow
2. Test sign-in flow
3. Test session persistence
4. Create test accounts
5. Customize styling (optional)
6. Add database schema (future)

---

**Dev Server**: http://localhost:3000
**Status**: ✅ Ready for Testing


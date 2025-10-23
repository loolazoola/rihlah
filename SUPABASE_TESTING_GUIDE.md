# Supabase Integration - Testing Guide

## 🧪 Complete Testing Procedures

### Prerequisites
- Dev server running: `npm run dev`
- Browser open: `http://localhost:3000`
- Browser DevTools available: F12

---

## Test 1: Sign-Up Flow

### Steps
1. **Open Landing Page**
   - Navigate to `http://localhost:3000`
   - Verify page loads without errors

2. **Click Register Button**
   - Click "Register" button in header (desktop or mobile)
   - Verify auth modal opens
   - Verify modal shows "Create Account" title
   - Verify form has Email, Password, Confirm Password fields

3. **Fill Sign-Up Form**
   - Email: `test@example.com` (use unique email)
   - Password: `TestPassword123!`
   - Confirm Password: `TestPassword123!`
   - Click "Create Account"

4. **Verify Success**
   - Check for success message: "Sign up successful!"
   - Modal should close after 2 seconds
   - Header should show user email
   - "Sign Out" button should appear

5. **Verify in Supabase**
   - Go to Supabase dashboard
   - Navigate to Authentication → Users
   - Verify new user appears in list

---

## Test 2: Sign-In Flow

### Steps
1. **Sign Out First** (if logged in)
   - Click "Sign Out" button
   - Verify buttons return to "Sign In" and "Register"

2. **Click Sign In Button**
   - Click "Sign In" button in header
   - Verify auth modal opens
   - Verify modal shows "Sign In" title
   - Verify form has Email and Password fields only

3. **Fill Sign-In Form**
   - Email: `test@example.com` (from previous test)
   - Password: `TestPassword123!`
   - Click "Sign In"

4. **Verify Success**
   - Check for success message: "Sign in successful!"
   - Modal should close after 1 second
   - Header should show user email
   - "Sign Out" button should appear

5. **Test Invalid Credentials**
   - Click "Sign In" again
   - Enter wrong password
   - Click "Sign In"
   - Verify error message appears
   - Modal should remain open

---

## Test 3: Session Persistence

### Steps
1. **Sign In**
   - Complete sign-in flow (Test 2)
   - Verify user email shows in header

2. **Refresh Page**
   - Press F5 or Ctrl+R
   - Wait for page to load
   - Verify user email still shows in header
   - Verify "Sign Out" button is visible

3. **Close and Reopen Browser**
   - Close browser completely
   - Reopen browser
   - Navigate to `http://localhost:3000`
   - Verify user email still shows in header
   - Verify session persisted

4. **Sign Out**
   - Click "Sign Out" button
   - Verify buttons return to "Sign In" and "Register"
   - Refresh page
   - Verify still signed out

---

## Test 4: Modal Switching

### Steps
1. **Open Sign-In Modal**
   - Click "Sign In" button
   - Verify modal shows "Sign In" title

2. **Switch to Sign-Up**
   - Click "Sign Up" link at bottom
   - Verify modal changes to "Create Account"
   - Verify Confirm Password field appears

3. **Switch Back to Sign-In**
   - Click "Sign In" link at bottom
   - Verify modal changes back to "Sign In"
   - Verify Confirm Password field disappears

4. **Close Modal**
   - Click X button in top-right
   - Verify modal closes
   - Verify page is still visible

---

## Test 5: Form Validation

### Steps
1. **Empty Email**
   - Open Sign-In modal
   - Leave email empty
   - Try to submit
   - Verify browser shows "required" message

2. **Invalid Email**
   - Enter `notanemail`
   - Try to submit
   - Verify browser shows "invalid email" message

3. **Short Password**
   - Enter email: `test@example.com`
   - Enter password: `123`
   - Try to submit
   - Verify error message (Supabase requires 6+ chars)

4. **Mismatched Passwords (Sign-Up)**
   - Open Sign-Up modal
   - Email: `test@example.com`
   - Password: `TestPassword123!`
   - Confirm: `DifferentPassword123!`
   - Try to submit
   - Verify error: "Passwords do not match"

---

## Test 6: Responsive Design

### Mobile (< 640px)
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select iPhone 12 or similar
4. Click "Register" button
5. Verify modal is readable on mobile
6. Verify form fields are full width
7. Verify buttons are clickable
8. Complete sign-up flow

### Tablet (640px - 1024px)
1. Select iPad or similar in DevTools
2. Verify modal is centered
3. Verify form is readable
4. Verify buttons are properly sized

### Desktop (> 1024px)
1. Maximize browser window
2. Verify modal is centered
3. Verify form is properly sized
4. Verify header buttons are visible

---

## Test 7: Error Handling

### Network Error
1. Open DevTools (F12)
2. Go to Network tab
3. Check "Offline" checkbox
4. Try to sign in
5. Verify error message appears
6. Uncheck "Offline"

### Invalid Credentials
1. Open Sign-In modal
2. Enter: `test@example.com`
3. Enter password: `WrongPassword123!`
4. Click "Sign In"
5. Verify error message: "Invalid login credentials"

### Account Not Found
1. Open Sign-In modal
2. Enter: `nonexistent@example.com`
3. Enter password: `TestPassword123!`
4. Click "Sign In"
5. Verify error message appears

---

## Test 8: Browser Console Debugging

### Check Session
```javascript
// Open DevTools Console (F12)
const { data } = await supabase.auth.getSession();
console.log(data.session);
```

Expected output:
```javascript
{
  user: { id: "...", email: "test@example.com", ... },
  session: { access_token: "...", refresh_token: "...", ... }
}
```

### Check Current User
```javascript
const { data: { user } } = await supabase.auth.getUser();
console.log(user);
```

Expected output:
```javascript
{
  id: "...",
  email: "test@example.com",
  email_confirmed_at: "...",
  ...
}
```

### Check Auth State
```javascript
// Listen for auth changes
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth event:', event);
  console.log('Session:', session);
});
```

---

## Test 9: Performance

### Page Load Time
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Check load time (should be < 3 seconds)
5. Verify no failed requests

### Modal Open Time
1. Click "Register" button
2. Verify modal opens instantly (< 500ms)
3. Verify no lag or stuttering

### Sign-In Time
1. Fill sign-in form
2. Click "Sign In"
3. Verify response within 2-3 seconds
4. Verify no loading delays

---

## Test 10: Cross-Browser Testing

### Chrome/Edge
- [ ] Sign-up works
- [ ] Sign-in works
- [ ] Session persists
- [ ] Modal responsive

### Firefox
- [ ] Sign-up works
- [ ] Sign-in works
- [ ] Session persists
- [ ] Modal responsive

### Safari
- [ ] Sign-up works
- [ ] Sign-in works
- [ ] Session persists
- [ ] Modal responsive

---

## ✅ Testing Checklist

### Core Functionality
- [ ] Sign-up flow works
- [ ] Sign-in flow works
- [ ] Sign-out works
- [ ] Session persists on refresh
- [ ] Session persists after browser close

### Form Validation
- [ ] Email validation works
- [ ] Password validation works
- [ ] Confirm password matching works
- [ ] Error messages display

### UI/UX
- [ ] Modal opens/closes smoothly
- [ ] Mode switching works
- [ ] User email displays in header
- [ ] Buttons update based on auth state

### Responsive Design
- [ ] Mobile (< 640px) works
- [ ] Tablet (640-1024px) works
- [ ] Desktop (> 1024px) works

### Error Handling
- [ ] Invalid credentials show error
- [ ] Network errors handled
- [ ] Form validation errors show
- [ ] Success messages display

### Performance
- [ ] Page loads quickly
- [ ] Modal opens instantly
- [ ] Sign-in responds quickly
- [ ] No console errors

---

## 🐛 Troubleshooting

### Modal Won't Open
- Check browser console for errors (F12)
- Verify `AuthProvider` is in `app/layout.tsx`
- Verify `authModalOpen` state is being set

### Sign-In Fails
- Verify email is correct
- Verify password is correct
- Check Supabase dashboard for user
- Check browser console for error details

### Session Lost on Refresh
- Check browser localStorage is enabled
- Check browser console for errors
- Verify `.env.local` has correct credentials

### Form Won't Submit
- Check all required fields are filled
- Check email format is valid
- Check password is at least 6 characters
- Check browser console for errors

---

## 📊 Test Results Template

```
Date: ___________
Tester: ___________
Browser: ___________
OS: ___________

Test 1 - Sign-Up: [ ] PASS [ ] FAIL
Test 2 - Sign-In: [ ] PASS [ ] FAIL
Test 3 - Session Persistence: [ ] PASS [ ] FAIL
Test 4 - Modal Switching: [ ] PASS [ ] FAIL
Test 5 - Form Validation: [ ] PASS [ ] FAIL
Test 6 - Responsive Design: [ ] PASS [ ] FAIL
Test 7 - Error Handling: [ ] PASS [ ] FAIL
Test 8 - Console Debugging: [ ] PASS [ ] FAIL
Test 9 - Performance: [ ] PASS [ ] FAIL
Test 10 - Cross-Browser: [ ] PASS [ ] FAIL

Overall Result: [ ] PASS [ ] FAIL

Notes:
_________________________________
_________________________________
```

---

**Status**: ✅ Ready for Testing
**Dev Server**: http://localhost:3000


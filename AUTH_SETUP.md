# Authentication Setup Guide

This guide will help you set up user authentication for your Instagram ecommerce management app.

## Prerequisites

- Supabase project already set up (see `SUPABASE_SETUP.md`)
- Database schema already created

## Step 1: Enable Authentication in Supabase

1. **Go to your Supabase project dashboard**
2. **Click on "Authentication" in the left sidebar**
3. **Click on "Settings"**
4. **Configure the following settings:**

### Site URL
- Set to: `com.instaecommerce.app://` (for mobile app)
- Or: `http://localhost:3000` (for development)

### Redirect URLs
Add these URLs:
- `com.instaecommerce.app://reset-password`
- `http://localhost:3000/reset-password` (for development)

### Email Settings
- **Enable email confirmations**: ✅ (recommended)
- **Enable email change confirmations**: ✅ (recommended)
- **Enable password reset**: ✅ (recommended)

## Step 2: Update Database Schema

1. **Go to your Supabase SQL Editor**
2. **Run the updated schema** (if you haven't already):

```sql
-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow all operations on orders" ON orders;

-- Add user_id column if it doesn't exist
ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Create user-based policies
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own orders" ON orders
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own orders" ON orders
  FOR DELETE USING (auth.uid() = user_id);
```

## Step 3: Test Authentication Flow

### Test Registration
1. **Start your app**: `npm start`
2. **Open the app on your device/simulator**
3. **Tap "ثبت نام کنید" (Register)**
4. **Fill in the registration form:**
   - Full Name: Your name
   - Email: Your email address
   - Password: At least 6 characters
   - Confirm Password: Same as password
5. **Tap "ثبت نام" (Register)**
6. **Check your email for confirmation link**
7. **Click the confirmation link**

### Test Login
1. **After confirming your email, go back to the app**
2. **Tap "وارد شوید" (Login)**
3. **Enter your email and password**
4. **Tap "ورود" (Login)**
5. **You should be logged in and see the main app**

### Test Order Management
1. **Add a new order** - it should be saved to your user account
2. **Check Supabase dashboard** - the order should have your user_id
3. **Log out and log in with a different account**
4. **You should only see orders for the current user**

## Step 4: Configure Email Templates (Optional)

1. **Go to Authentication > Email Templates**
2. **Customize the templates** with your app branding
3. **Update the redirect URLs** to match your app

### Confirmation Email Template
```html
<h2>Welcome to Instagram Ecommerce Manager!</h2>
<p>Click the link below to confirm your email:</p>
<a href="{{ .ConfirmationURL }}">Confirm Email</a>
```

### Password Reset Template
```html
<h2>Reset Your Password</h2>
<p>Click the link below to reset your password:</p>
<a href="{{ .ConfirmationURL }}">Reset Password</a>
```

## Step 5: Test User Isolation

1. **Create two different user accounts**
2. **Add orders with each account**
3. **Verify that each user only sees their own orders**
4. **Test that users cannot access each other's data**

## Troubleshooting

### Common Issues:

1. **"Invalid email or password" error:**
   - Make sure the user has confirmed their email
   - Check that the email and password are correct
   - Verify that the user exists in Supabase Auth

2. **"User not authenticated" error:**
   - Check that the user is logged in
   - Verify that the session is valid
   - Make sure the app is properly wrapped with AuthProvider

3. **Orders not showing:**
   - Check that the user_id is being set correctly
   - Verify that RLS policies are working
   - Check the browser console for errors

4. **Email confirmation not working:**
   - Check the Site URL and Redirect URLs in Supabase
   - Verify that the email template is correct
   - Check spam folder for confirmation emails

### Testing Commands:

```bash
# Check if user is authenticated
console.log('User:', authState.user);
console.log('Session:', authState.session);

# Check orders in database
SELECT * FROM orders WHERE user_id = 'your-user-id';
```

## Security Features

### What's Protected:
- ✅ User registration and login
- ✅ Password reset functionality
- ✅ User-specific data isolation
- ✅ Row Level Security (RLS) policies
- ✅ Secure session management
- ✅ Email verification

### User Data Privacy:
- Each user only sees their own orders
- Orders are automatically associated with the logged-in user
- Data is protected by Supabase RLS policies
- Sessions are managed securely

## Next Steps

1. **Customize the UI** to match your brand
2. **Add user profile management**
3. **Implement role-based permissions** (if needed)
4. **Add social login** (Google, Apple, etc.)
5. **Set up analytics** for user behavior
6. **Configure backup and monitoring**

## Production Considerations

1. **Update Site URL** to your production domain
2. **Configure custom email domain** (optional)
3. **Set up monitoring** for authentication events
4. **Implement rate limiting** for login attempts
5. **Add security headers** and CORS settings
6. **Set up backup** for user data

## Support

If you encounter issues:
1. Check the Supabase Auth documentation
2. Look at the browser console for errors
3. Verify your configuration in Supabase dashboard
4. Test with a fresh user account
5. Check the Supabase logs for server-side errors

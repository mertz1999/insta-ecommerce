# Supabase Setup Guide for Instagram Ecommerce App

This guide will help you set up Supabase PostgreSQL database for your Instagram ecommerce management app.

## Step 1: Create a Supabase Project

1. **Go to [Supabase](https://supabase.com)**
2. **Sign up or log in** to your account
3. **Click "New Project"**
4. **Fill in the project details:**
   - Organization: Select or create one
   - Project Name: `instagram-ecommerce` (or any name you prefer)
   - Database Password: Create a strong password (save this!)
   - Region: Choose the closest region to your users
5. **Click "Create new project"**
6. **Wait for the project to be created** (this takes a few minutes)

## Step 2: Get Your Project Credentials

1. **Go to your project dashboard**
2. **Click on "Settings" in the left sidebar**
3. **Click on "API"**
4. **Copy the following values:**
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon/public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Configure Your App

1. **Open the file:** `src/config/env.ts`
2. **Replace the placeholder values:**

```typescript
export const ENV = {
  SUPABASE_URL: 'https://your-project-id.supabase.co', // Replace with your Project URL
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', // Replace with your anon key
};
```

## Step 4: Set Up the Database Schema

1. **Go to your Supabase project dashboard**
2. **Click on "SQL Editor" in the left sidebar**
3. **Click "New Query"**
4. **Copy and paste the entire contents of `database/schema.sql`**
5. **Click "Run" to execute the SQL**

This will create:
- `orders` table with all necessary columns
- Indexes for better performance
- Row Level Security (RLS) policies
- Automatic timestamp updates

## Step 5: Test the Connection

1. **Start your app:**
   ```bash
   npm start
   ```

2. **Open the app on your phone or simulator**
3. **Try adding a new order**
4. **Check your Supabase dashboard:**
   - Go to "Table Editor"
   - Click on "orders" table
   - You should see your test order!

## Step 6: Configure Row Level Security (Optional)

By default, the app allows all operations. For production, you should:

1. **Go to "Authentication" > "Policies"**
2. **Create specific policies for your use case**
3. **Consider implementing user authentication**

## Troubleshooting

### Common Issues:

1. **"Invalid API key" error:**
   - Double-check your SUPABASE_URL and SUPABASE_ANON_KEY
   - Make sure there are no extra spaces or characters

2. **"Table doesn't exist" error:**
   - Make sure you ran the SQL schema in Step 4
   - Check that the table name is exactly "orders"

3. **Network errors:**
   - Check your internet connection
   - Verify your Supabase project is active

4. **Permission denied errors:**
   - Check your RLS policies
   - Make sure the anon key has the right permissions

### Testing Database Connection:

You can test if your connection works by adding this to your app temporarily:

```typescript
// Add this to any screen to test
import { supabase } from '../config/supabase';

const testConnection = async () => {
  const { data, error } = await supabase.from('orders').select('count');
  if (error) {
    console.log('Database error:', error);
  } else {
    console.log('Database connected!', data);
  }
};
```

## Database Schema Details

The `orders` table has the following structure:

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key (auto-generated) |
| customer_name | VARCHAR(255) | Customer's full name |
| description | TEXT | Order description |
| phone_number | VARCHAR(20) | Customer's phone number |
| email | VARCHAR(255) | Customer's email (optional) |
| status | VARCHAR(20) | Order status |
| created_at | TIMESTAMP | When the order was created |
| updated_at | TIMESTAMP | When the order was last updated |

## Security Notes

- The anon key is safe to use in client-side code
- Row Level Security is enabled for additional protection
- For production apps, consider implementing user authentication
- Never commit your actual credentials to version control

## Next Steps

Once your database is set up:

1. **Test all CRUD operations** (Create, Read, Update, Delete)
2. **Add more features** like user authentication
3. **Set up backups** in Supabase dashboard
4. **Monitor usage** in the Supabase dashboard
5. **Consider upgrading** to a paid plan for production use

## Support

If you encounter any issues:

1. Check the Supabase documentation
2. Look at the browser console for error messages
3. Check the Supabase dashboard for any service issues
4. Make sure your project is not paused (free tier has limits)

# Supabase setup (Bliss Nail Bar)

The website stores booking requests, contact messages and site settings in Supabase. These steps are
done once, in the Supabase dashboard.

## 1. Create the tables and security rules

1. Open your project → **SQL Editor** → **New query**.
2. Paste everything from [`schema.sql`](schema.sql) and click **Run**.
3. You should see "Success. No rows returned".

## 2. Turn off public sign-ups

Only salon staff should have accounts.

**Authentication → Sign In / Providers** (older dashboards: **Authentication → Providers / Settings**)
→ switch **Allow new users to sign up** off.

## 3. Add each staff member

1. **Authentication → Users → Add user → Create new user.** Enter their email and a password, and tick
   **Auto Confirm User**.
2. Then mark them as staff in **SQL Editor** (change the email):

   ```sql
   insert into public.staff (user_id)
   select id from auth.users where email = 'person@example.com';
   ```

They can now sign in at `/admin/login` with that email and password. Someone with a login who is not in
the `staff` table is turned away and sees no data.

To remove someone: delete them under **Authentication → Users** (their staff row goes with them).

## 4. Website keys

The site reads two values from `.env.local` (never committed):

```
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable / anon key>
```

Use the **publishable (anon)** key only. The `service_role` / secret key must never go in this app.
When the site is hosted (Netlify, Vercel…), add the same two values as environment variables there.

Without these values the site still runs, saving to the browser only, which is fine for design work.

## What the rules allow

| Who | Booking requests | Contact messages | Site settings |
| --- | --- | --- | --- |
| Website visitors | send only | send only | read |
| Staff (signed in, in `staff`) | read, update, delete | read, delete | read, edit |

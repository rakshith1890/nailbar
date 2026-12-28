# Supabase setup (Bliss Nail Bar)

The website stores booking requests, contact messages, customer accounts and site settings in Supabase. These steps are
done once, in the Supabase dashboard.

## 1. Create the tables and security rules

1. Open your project → **SQL Editor** → **New query**.
2. Paste everything from [`schema.sql`](schema.sql) and click **Run**.
3. You should see "Success. No rows returned".

The file is safe to run again. Do that whenever it changes, before the website version that needs it goes live.

## 2. Public sign-ups

**Authentication → Sign In / Providers** (older dashboards: **Authentication → Providers / Settings**)
→ **Allow new users to sign up**:

- **Off** while only staff have accounts.
- **On** once customer accounts are switched on (section 5). A customer account never opens the staff
  dashboard: that needs a row in the `staff` table, which nobody can add from the website.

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

## 5. Customer accounts

Customers join with their email and a password (or Google, section 6). A code sent by email confirms the
address when they join, and lets them choose a new password if they forget it. "Join us" stays hidden until
the last step, so do these in order:

1. Run the latest [`schema.sql`](schema.sql) (section 1).
2. **Email sending.** Supabase's built-in email is only for testing: it is heavily limited and may only
   reach your own team. In Resend, verify a domain the salon owns (a `vercel.app` address can't be used)
   and create an API key. Then in Supabase → **Authentication → Emails → SMTP Settings**, turn on custom
   SMTP: host `smtp.resend.com`, port `465`, username `resend`, password = the Resend API key, sender =
   an address on that domain. The key lives only there, never in this app or in a `VITE_` variable.
3. **Email templates.** In **Authentication → Emails → Templates**, put the code in both **Confirm sign
   up** (joining) and **Reset password** (forgotten passwords), for example:

   ```html
   <h2>Your Bliss Nail Bar code</h2>
   <p>Enter this code on our website: <strong>{{ .Token }}</strong></p>
   <p>If you didn't ask for it, you can ignore this email.</p>
   ```

   Leave out the link, so the code is the only way in.
4. Keep **Confirm email** on (**Sign In / Providers → Email**). Past bookings are shown to whoever
   confirms the address, so this must never be off.
5. **Passwords** (**Sign In / Providers → Email**): set the minimum length to 8, the same as the website
   (`MIN_PASSWORD` in `src/lib/account.ts`). Leave **Require current password when changing password** off,
   or people who forgot theirs may not be able to choose a new one.
6. Turn **Allow new users to sign up** on.
7. Set `VITE_CUSTOMER_ACCOUNTS=true` for the site and redeploy. Try it on the develop preview first.

To hide sign-in again, remove that setting and redeploy. Booking without an account always works.

## 6. Sign in with Google

Adds "Continue with Google" above the email and password. Do section 5 first, then:

1. In the [Google Cloud console](https://console.cloud.google.com), signed in with an account the salon
   owns, create a project and open **Google Auth Platform**.
   - **Branding:** name "Bliss Nail Bar", support email, home page and privacy policy links.
   - **Audience:** External. Only the test users you list can sign in until the app is published.
   - **Data access:** only `openid`, `userinfo.email` and `userinfo.profile`. Nothing else is needed, and
     more would need a longer review by Google.
2. **Clients → Create client → Web application.**
   - **Authorized JavaScript origins:** the live site, the develop preview, and `http://localhost:5173`.
   - **Authorized redirect URIs:** the callback address shown in Supabase → **Authentication → Sign In /
     Providers → Google** (`https://<your-project>.supabase.co/auth/v1/callback`).
3. On that Supabase page, turn Google on and paste in the client ID and secret. The secret lives only
   there, never in this app or in a `VITE_` variable.
4. **Authentication → URL Configuration:** set **Site URL** to the live site, and add these exact
   addresses to **Redirect URLs** (no wildcards, so nobody can be sent anywhere else):
   `https://<live site>/sign-in`, `https://<develop preview>/sign-in` and `http://localhost:5173/sign-in`.
5. Set `VITE_GOOGLE_SIGN_IN=true` as well as `VITE_CUSTOMER_ACCOUNTS=true`, and redeploy. Try it on the
   develop preview first, including one person using a password and then Google with the same address:
   Supabase should open the same account both times.

Until Google has verified the brand, its screen shows the `supabase.co` address instead of the salon's
name. Verification can take a few business days, so start it early.

Google sign-in never makes anyone staff. A staff member whose Google account uses their staff email does
open their own staff account with it, so staff should keep their Google accounts well protected.

## What the rules allow

| Who | Booking requests | Contact messages | Customer details | Site settings |
| --- | --- | --- | --- | --- |
| Website visitors | send only | send only | none | read |
| Customers (signed in) | send, and see their own without staff notes | send only | own only | read |
| Staff (signed in, in `staff`) | read, update, delete | read, delete | own only | read, edit |

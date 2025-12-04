-- Remove conflicting triggers that might be causing the signup error
-- This is common if you had a previous "User Management" setup

-- Drop the trigger if it exists
drop trigger if exists on_auth_user_created on auth.users;

-- Drop the function if it exists
drop function if exists public.handle_new_user();

-- Ensure the profiles table has the correct permissions
grant all on table public.profiles to postgres;
grant all on table public.profiles to service_role;
grant select, insert, update on table public.profiles to authenticated;
grant select, insert on table public.profiles to anon;

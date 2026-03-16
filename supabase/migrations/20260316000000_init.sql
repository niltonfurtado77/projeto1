-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'Viewer' CHECK (role IN ('Admin', 'Operator', 'Viewer')),
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  initials TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create shipments table
CREATE TABLE IF NOT EXISTS shipments (
  id TEXT PRIMARY KEY,
  vessel TEXT NOT NULL,
  commodity TEXT NOT NULL,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  status TEXT NOT NULL,
  eta TEXT NOT NULL,
  performance INTEGER NOT NULL,
  delay TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

-- Create policies for users
CREATE OR REPLACE FUNCTION public.check_user_role(target_roles TEXT[])
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = ANY(target_roles)
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON users
  FOR SELECT USING (public.check_user_role(ARRAY['Admin']));

CREATE POLICY "Admins can update all profiles" ON users
  FOR UPDATE USING (public.check_user_role(ARRAY['Admin']));

CREATE POLICY "Admins can insert profiles" ON users
  FOR INSERT WITH CHECK (public.check_user_role(ARRAY['Admin']));

CREATE POLICY "Admins can delete profiles" ON users
  FOR DELETE USING (public.check_user_role(ARRAY['Admin']));

-- Create policies for shipments
CREATE POLICY "Anyone can view shipments" ON shipments
  FOR SELECT USING (true);

CREATE POLICY "Operators and Admins can manage shipments" ON shipments
  FOR ALL USING (public.check_user_role(ARRAY['Admin', 'Operator']));

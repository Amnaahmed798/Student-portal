-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert dummy data
INSERT INTO courses (title, description) VALUES
  ('Web Development', 'Learn HTML, CSS, JavaScript'),
  ('Python Programming', 'Beginner to advanced Python course'),
  ('Data Science', 'Learn data analysis with Pandas')
ON CONFLICT DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all authenticated users to read courses
CREATE POLICY "Allow authenticated users to read courses" ON courses
  FOR SELECT USING (auth.role() = 'authenticated');

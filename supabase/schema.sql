-- ============================================================
-- Portal Kelas PKN — Supabase Schema + RLS Policies
-- Jalankan file ini di Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. Tabel Profiles (Tenant / Profil Guru)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email       TEXT UNIQUE NOT NULL,
  full_name   TEXT,
  school_name TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Guru hanya bisa baca/ubah profil miliknya sendiri
CREATE POLICY "profiles: guru baca milik sendiri"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles: guru upsert milik sendiri"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles: guru update milik sendiri"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- ============================================================
-- 2. Tabel Classes (Kelas)
-- ============================================================
CREATE TABLE IF NOT EXISTS classes (
  id                  UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  teacher_id          UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  class_name          TEXT NOT NULL,
  subject_name        TEXT NOT NULL,
  student_access_code TEXT DEFAULT 'muridmandabo',
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE classes ENABLE ROW LEVEL SECURITY;

-- Guru: full CRUD atas kelas miliknya
CREATE POLICY "classes: guru full access"
  ON classes FOR ALL
  USING (auth.uid() = teacher_id)
  WITH CHECK (auth.uid() = teacher_id);

-- Publik (siswa): hanya bisa SELECT (untuk memilih kelas)
CREATE POLICY "classes: publik baca semua"
  ON classes FOR SELECT
  TO anon
  USING (true);

-- ============================================================
-- 3. Tabel Students (Siswa)
-- ============================================================
CREATE TABLE IF NOT EXISTS students (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id   UUID REFERENCES classes(id) ON DELETE CASCADE NOT NULL,
  teacher_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  nis        TEXT,
  full_name  TEXT NOT NULL,
  qr_token   TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Guru: full CRUD atas siswa miliknya
CREATE POLICY "students: guru full access"
  ON students FOR ALL
  USING (auth.uid() = teacher_id)
  WITH CHECK (auth.uid() = teacher_id);

-- Publik (siswa): bisa SELECT siswa berdasarkan class_id (untuk memilih nama di QR)
CREATE POLICY "students: publik baca per kelas"
  ON students FOR SELECT
  TO anon
  USING (true);

-- ============================================================
-- 4. Tabel Materials (Materi Pembelajaran)
-- ============================================================
CREATE TABLE IF NOT EXISTS materials (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id      UUID REFERENCES classes(id) ON DELETE CASCADE NOT NULL,
  teacher_id    UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title         TEXT NOT NULL,
  chapter       TEXT NOT NULL,
  description   TEXT,
  resource_url  TEXT NOT NULL,
  resource_type TEXT CHECK (resource_type IN ('youtube', 'gdrive', 'pdf', 'canva')),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE materials ENABLE ROW LEVEL SECURITY;

-- Guru: full CRUD atas materi miliknya
CREATE POLICY "materials: guru full access"
  ON materials FOR ALL
  USING (auth.uid() = teacher_id)
  WITH CHECK (auth.uid() = teacher_id);

-- Publik (siswa): bisa SELECT materi
CREATE POLICY "materials: publik baca"
  ON materials FOR SELECT
  TO anon
  USING (true);

-- ============================================================
-- 5. Tabel Attendance (Absensi)
-- ============================================================
CREATE TABLE IF NOT EXISTS attendance (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id        UUID REFERENCES classes(id) ON DELETE CASCADE NOT NULL,
  student_id      UUID REFERENCES students(id) ON DELETE CASCADE NOT NULL,
  teacher_id      UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  attendance_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status          TEXT CHECK (status IN ('Hadir', 'Izin', 'Sakit', 'Alpa')) NOT NULL,
  scan_method     TEXT CHECK (scan_method IN ('QR_SCAN', 'MANUAL')) DEFAULT 'MANUAL',
  scanned_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, attendance_date)
);

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- Guru: full CRUD atas absensi miliknya
CREATE POLICY "attendance: guru full access"
  ON attendance FOR ALL
  USING (auth.uid() = teacher_id)
  WITH CHECK (auth.uid() = teacher_id);

-- Publik (siswa): bisa SELECT absensi (untuk lihat rekap sendiri)
CREATE POLICY "attendance: publik baca"
  ON attendance FOR SELECT
  TO anon
  USING (true);

-- ============================================================
-- Trigger: Auto-create profile saat user baru daftar via Google
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  )
  ON CONFLICT (id) DO UPDATE
    SET full_name = EXCLUDED.full_name,
        email     = EXCLUDED.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

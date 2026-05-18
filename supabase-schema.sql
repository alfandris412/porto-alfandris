-- ═══════════════════════════════════════════════════════════
-- Portfolio Al Fandris — Complete Supabase SQL Schema
-- Copy-paste this entire file into Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════

-- TABLE: projects
CREATE TABLE projects (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  order_index   INT DEFAULT 0,
  featured      BOOLEAN DEFAULT false,
  status        TEXT DEFAULT 'completed' CHECK (status IN ('completed','in_progress','maintained')),
  category      TEXT DEFAULT 'fullstack' CHECK (category IN ('fullstack','frontend','backend','mobile','ai')),
  name          TEXT NOT NULL,
  subtitle_id   TEXT, subtitle_en TEXT,
  short_desc_id TEXT, short_desc_en TEXT,
  challenge_id  TEXT, challenge_en TEXT,
  solution_id   TEXT, solution_en TEXT,
  outcome_id    TEXT, outcome_en TEXT,
  link_official TEXT, link_demo TEXT, link_github TEXT,
  role          TEXT DEFAULT 'Full Stack Developer',
  timeline      TEXT, team_size TEXT DEFAULT 'Solo', client TEXT DEFAULT 'Personal Project',
  cover_image   TEXT,
  screenshots   JSONB DEFAULT '[]'::jsonb,
  tech_tags     JSONB DEFAULT '[]'::jsonb,
  metrics       JSONB DEFAULT '[]'::jsonb,
  build_process JSONB DEFAULT '[]'::jsonb,
  challenges    JSONB DEFAULT '[]'::jsonb,
  related_slugs TEXT[] DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);

-- TABLE: skills
CREATE TABLE skills (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_index   INT DEFAULT 0,
  type          TEXT DEFAULT 'mastered' CHECK (type IN ('mastered','learning','tool')),
  category      TEXT DEFAULT 'frontend' CHECK (category IN ('frontend','backend','database','devops','design','mobile','ai')),
  name          TEXT NOT NULL,
  experience    TEXT,
  proficiency   INT DEFAULT 3 CHECK (proficiency BETWEEN 1 AND 5),
  confidence    TEXT DEFAULT 'comfortable' CHECK (confidence IN ('expert','proficient','comfortable')),
  use_case_id   TEXT, use_case_en TEXT,
  progress      TEXT DEFAULT 'just_started' CHECK (progress IN ('just_started','getting_comfortable','almost_there')),
  why_id        TEXT, why_en TEXT,
  resource      TEXT, timeline TEXT,
  icon_url      TEXT,
  color         TEXT DEFAULT '#C8FF00',
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- TABLE: certificates
CREATE TABLE certificates (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_index   INT DEFAULT 0,
  category      TEXT DEFAULT 'webdev' CHECK (category IN ('webdev','cloud','ai','design','academic','other')),
  name_id       TEXT NOT NULL, name_en TEXT,
  issuer        TEXT NOT NULL, issuer_color TEXT DEFAULT '#C8FF00',
  date_issued   TEXT, has_expiry BOOLEAN DEFAULT false, expiry_date TEXT,
  credential_id TEXT, verify_url TEXT,
  desc_id       TEXT, desc_en TEXT,
  skills_covered TEXT[] DEFAULT '{}',
  certificate_image TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- TABLE: courses
CREATE TABLE courses (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_index   INT DEFAULT 0,
  name_id       TEXT NOT NULL, name_en TEXT,
  platform      TEXT NOT NULL,
  status        TEXT DEFAULT 'completed' CHECK (status IN ('completed','in_progress','planned')),
  duration      TEXT, has_certificate BOOLEAN DEFAULT false, resource_url TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- TABLE: education
CREATE TABLE education (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_index   INT DEFAULT 0,
  institution   TEXT NOT NULL,
  degree_id     TEXT, degree_en TEXT,
  level         TEXT, period_start TEXT, period_end TEXT,
  status        TEXT DEFAULT 'graduated' CHECK (status IN ('graduated','ongoing')),
  location      TEXT, gpa TEXT, logo_url TEXT,
  courses       JSONB DEFAULT '[]'::jsonb,
  achievements  JSONB DEFAULT '[]'::jsonb,
  thesis        JSONB DEFAULT '{}'::jsonb,
  activities    JSONB DEFAULT '[]'::jsonb,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- TABLE: site_settings
CREATE TABLE site_settings (
  key           TEXT PRIMARY KEY,
  value         JSONB NOT NULL,
  updated_at    TIMESTAMPTZ DEFAULT now()
);

-- SEED: site_settings
INSERT INTO site_settings (key, value) VALUES
('availability', '"open"'),
('contact_email', '"alfandris.04@gmail.com"'),
('cv_url', '"#"'),
('social_links', '{"github":"https://github.com/alfandris","linkedin":"https://linkedin.com/in/alfandris","instagram":"https://instagram.com/alfandris","whatsapp":"#"}'),
('hero_bio', '{"id":"Seorang Junior Web Developer dari Garut yang passionate membangun solusi web fungsional dan bermakna.","en":"A Junior Web Developer from Garut passionate about building functional and meaningful web solutions."}');

-- RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read" ON projects FOR SELECT USING (true);
CREATE POLICY "public_read" ON skills FOR SELECT USING (true);
CREATE POLICY "public_read" ON certificates FOR SELECT USING (true);
CREATE POLICY "public_read" ON courses FOR SELECT USING (true);
CREATE POLICY "public_read" ON education FOR SELECT USING (true);
CREATE POLICY "public_read" ON site_settings FOR SELECT USING (true);

CREATE POLICY "admin_all" ON projects FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_all" ON skills FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_all" ON certificates FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_all" ON courses FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_all" ON education FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_all" ON site_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Auto-update trigger
CREATE OR REPLACE FUNCTION update_updated_at() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;
CREATE TRIGGER projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- SEED: projects
INSERT INTO projects (slug, name, order_index, featured, category, status, subtitle_id, subtitle_en, short_desc_id, short_desc_en, challenge_id, solution_id, outcome_id, challenge_en, solution_en, outcome_en, link_official, link_demo, link_github, role, timeline, team_size, client, tech_tags, metrics, related_slugs) VALUES
('bukukubuku-plus','BukuKuBuku+',1,true,'fullstack','completed','Platform Manajemen Buku Digital','Digital Book Management Platform','Aplikasi manajemen buku dengan fitur CRUD lengkap, autentikasi, dan pencarian real-time.','Book management app with full CRUD, authentication, and real-time search.','Membuat sistem yang mudah digunakan guru dan siswa untuk meminjam dan mengembalikan buku.','Membangun dengan Laravel MVC, Eloquent ORM untuk relasi data, dan Tailwind CSS.','Berhasil digunakan sebagai proyek sekolah dengan feedback positif dari guru pembimbing.','Building a system easy to use for teachers and students to borrow and return books.','Built with Laravel MVC, Eloquent ORM for data relations, and Tailwind CSS for UI.','Successfully used as a school project with positive feedback from supervising teacher.',null,'#','#','Full Stack Developer','2024','Solo','School Project','[{"name":"Laravel","category":"backend","color":"#FF2D20"},{"name":"PHP","category":"backend","color":"#777BB4"},{"name":"MySQL","category":"database","color":"#4479A1"},{"name":"Tailwind CSS","category":"frontend","color":"#38BDF8"},{"name":"JavaScript","category":"frontend","color":"#F7DF1E"}]','[{"value":4,"suffix":"","label_id":"Modul CRUD","label_en":"CRUD Modules"},{"value":1,"suffix":"","label_id":"Sistem Auth","label_en":"Auth System"},{"value":100,"suffix":"%","label_id":"Responsif","label_en":"Responsive"}]',ARRAY['hekkakriuk','lms-gmf']),
('hekkakriuk','Hekkakriuk',2,true,'fullstack','completed','Platform E-Commerce & Marketplace','E-Commerce & Marketplace Platform','Platform marketplace dengan listing produk, keranjang belanja, dan manajemen transaksi.','Marketplace platform with product listing, shopping cart, and transaction management.','Membangun sistem e-commerce yang menangani relasi kompleks antara produk, penjual, dan pembeli.','Merancang database dengan relasi tepat menggunakan Eloquent, UI responsif dengan Tailwind.','Proyek portofolio yang membuktikan kemampuan full-stack pada aplikasi kompleks.','Building an e-commerce system handling complex relations between products, sellers, buyers.','Designed database with proper Eloquent relations, responsive UI with Tailwind CSS.','Portfolio project proving full-stack capability on a complex application.',null,'#','#','Full Stack Developer','2024','Solo','Personal Project','[{"name":"Laravel","category":"backend","color":"#FF2D20"},{"name":"PHP","category":"backend","color":"#777BB4"},{"name":"MySQL","category":"database","color":"#4479A1"},{"name":"Tailwind CSS","category":"frontend","color":"#38BDF8"},{"name":"JavaScript","category":"frontend","color":"#F7DF1E"},{"name":"Blade","category":"frontend","color":"#FF2D20"}]','[{"value":1,"suffix":"","label_id":"E-Commerce","label_en":"E-Commerce"},{"value":1,"suffix":"","label_id":"Keranjang Belanja","label_en":"Cart System"},{"value":1,"suffix":"","label_id":"Auth Lengkap","label_en":"Full Auth"}]',ARRAY['bukukubuku-plus','project-ujikom']),
('lms-gmf','LMS GMF AeroAsia',3,true,'fullstack','completed','Learning Management System Enterprise','Enterprise Learning Management System','Sistem LMS untuk PT GMF AeroAsia — perusahaan MRO penerbangan terbesar di Asia Tenggara.','LMS for PT GMF AeroAsia — Southeast Asia largest aviation MRO company.','Membangun LMS yang mampu mengelola ribuan karyawan dengan modul training dan assessment.','Mengembangkan sistem berbasis Laravel dengan role management, modul kursus, dan dashboard.','Proyek enterprise yang membuktikan kemampuan bekerja pada sistem skala besar.','Building an LMS managing thousands of employees with training and assessment modules.','Developed Laravel-based system with role management, course modules, and analytics.','Enterprise project proving capability to work on large-scale production systems.','https://gmf-aeroasia.co.id','#',null,'Web Developer','2024-2025','Team','PT GMF AeroAsia','[{"name":"Laravel","category":"backend","color":"#FF2D20"},{"name":"PHP","category":"backend","color":"#777BB4"},{"name":"MySQL","category":"database","color":"#4479A1"},{"name":"Tailwind CSS","category":"frontend","color":"#38BDF8"},{"name":"JavaScript","category":"frontend","color":"#F7DF1E"}]','[{"value":1,"suffix":"","label_id":"Skala Enterprise","label_en":"Enterprise Scale"},{"value":1,"suffix":"","label_id":"Proyek Tim","label_en":"Team Project"},{"value":1,"suffix":"","label_id":"Client Nyata","label_en":"Real Client"}]',ARRAY['bukukubuku-plus','hekkakriuk']);

-- SEED: skills (mastered)
INSERT INTO skills (name,type,category,order_index,experience,proficiency,confidence,use_case_id,use_case_en,color) VALUES
('HTML5','mastered','frontend',1,'3 tahun',5,'proficient','Struktur semantik di semua proyek web','Semantic structure for all web projects','#E34F26'),
('CSS3','mastered','frontend',2,'3 tahun',4,'proficient','Styling custom, responsive design, animasi','Custom styling, responsive design, animations','#1572B6'),
('Tailwind CSS','mastered','frontend',3,'1.5 tahun',5,'proficient','Utility-first styling di proyek modern','Utility-first styling in modern projects','#38BDF8'),
('JavaScript','mastered','frontend',4,'2 tahun',4,'comfortable','Interaktivitas, DOM manipulation, fetch API','Interactivity, DOM manipulation, fetch API','#F7DF1E'),
('PHP','mastered','backend',5,'2 tahun',4,'comfortable','Server-side scripting, Laravel backend','Server-side scripting, Laravel backend','#777BB4'),
('Laravel','mastered','backend',6,'1 tahun',4,'comfortable','MVC pattern, REST API, Eloquent ORM','MVC pattern, REST API, Eloquent ORM','#FF2D20'),
('MySQL','mastered','database',7,'2 tahun',4,'comfortable','Relational database untuk semua proyek','Relational database for all projects','#4479A1'),
('Git & GitHub','mastered','devops',8,'2 tahun',5,'proficient','Version control, branching, kolaborasi tim','Version control, branching, team collaboration','#F05033');

-- SEED: skills (learning)
INSERT INTO skills (name,type,category,order_index,proficiency,progress,why_id,why_en,resource,timeline,color) VALUES
('React.js','learning','frontend',1,1,'just_started','Fondasi ekosistem modern frontend','Foundation for modern frontend ecosystem','Official Docs + roadmap.sh','~3 bulan','#61DAFB'),
('Next.js','learning','frontend',2,1,'just_started','Framework React untuk production-grade apps','React framework for production-grade apps','Dokumentasi Next.js 14 + YouTube','~4 bulan','#000000'),
('TypeScript','learning','frontend',3,1,'just_started','JavaScript yang lebih aman dan scalable','Safer and more scalable JavaScript','Total TypeScript by Matt Pocock','~3 bulan','#3178C6');

-- SEED: skills (tools)
INSERT INTO skills (name,type,category,order_index,color) VALUES
('VS Code','tool','devops',1,'#007ACC'),('XAMPP','tool','devops',2,'#FB7A24'),('Laragon','tool','devops',3,'#43853D'),
('Postman','tool','devops',4,'#FF6C37'),('Figma','tool','design',5,'#F24E1E'),('Vite','tool','devops',6,'#646CFF');

-- SEED: certificates
INSERT INTO certificates (name_id,name_en,issuer,issuer_color,category,date_issued,credential_id,verify_url,desc_id,desc_en,skills_covered) VALUES
('Bootcamp Laravel Full-Stack','Laravel Full-Stack Bootcamp','Sanbercode','#E84A26','webdev','2024','SBC-LARAVEL-2024-XXX','#','Menyelesaikan bootcamp intensif Laravel Full-Stack mencakup MVC, Eloquent, auth, REST API.','Completed intensive Laravel Full-Stack bootcamp covering MVC, Eloquent, auth, REST API.',ARRAY['Laravel','PHP','MySQL','REST API']);

-- SEED: education
INSERT INTO education (institution,degree_id,degree_en,level,period_start,period_end,status,location,order_index,achievements,courses,activities) VALUES
('SMKN 1 Garut','Pengembangan Perangkat Lunak dan Gim (PPLG)','Software and Game Development (PPLG)','SMK','2023','2026','ongoing','Garut, Jawa Barat',1,'[{"icon":"🎓","text_id":"Menempuh pendidikan jurusan PPLG","text_en":"Studying PPLG major"},{"icon":"💼","text_id":"Kolaborasi proyek LMS PT GMF AeroAsia","text_en":"Collaborated on LMS project for PT GMF AeroAsia"}]','[{"name_id":"Algoritma & Pemrograman","name_en":"Algorithm & Programming"},{"name_id":"Basis Data","name_en":"Database"},{"name_id":"Pemrograman Web","name_en":"Web Programming"}]','[{"text_id":"Mengerjakan proyek web mandiri","text_en":"Building independent web projects"}]'),
('Persis Tarogong','Sekolah Menengah Pertama','Junior High School','SMP','2020','2023','graduated','Tarogong, Garut',2,'[{"icon":"📚","text_id":"Lulus tahun 2023","text_en":"Graduated in 2023"}]','[]','[]');

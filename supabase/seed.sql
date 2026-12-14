-- ==============================================================================
-- INITIAL DATABASE SEED SCRIPT FOR DILSHA C
-- Projects matching resume details
-- ==============================================================================

INSERT INTO public.projects (id, title, description, image_url, live_url, github_url, tags, category)
VALUES
(
  'a1111111-1111-1111-1111-111111111111',
  'Agentic Framework for Satellite Imagery Analysis',
  'Developed a multi-agent AI framework for automated information extraction and cross-verification using textual data and satellite imagery. Integrated offline Vision-Language Models with geospatial workflows for self-hosted execution.',
  NULL,
  NULL,
  NULL,
  ARRAY['Python', 'Agentic AI', 'Computer Vision', 'Satellite Imagery', 'Ollama', 'Qwen', 'Moondream', 'OpenStreetMap', 'Nominatim'],
  'interactive'
),
(
  'b2222222-2222-2222-2222-222222222222',
  'FIREGUARD: Real-Time Fire & Smoke Detection System',
  'Built a real-time fire and smoke detection system using YOLOv8 and OpenCV to process live camera feeds. Developed multi-scale feature fusion (MES-Neck) enhancements to improve detection of small flames and early smoke, with a Flutter mobile application for instant alerts.',
  NULL,
  NULL,
  NULL,
  ARRAY['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'MES-Neck', 'Flutter', 'MySQL'],
  'mobile'
),
(
  'c3333333-3333-3333-3333-333333333333',
  'Surplus and Waste Food Management System',
  'Developed a database-driven web application connecting food donors with recipients to manage and redistribute surplus food, supporting efficient food redistribution and reducing food waste.',
  NULL,
  NULL,
  NULL,
  ARRAY['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
  'fullstack'
),
(
  'd4444444-4444-4444-4444-444444444444',
  'Titanic Survival Prediction',
  'Developed a supervised machine learning model to analyze passenger data and predict survival probabilities. Performed data preprocessing, exploratory analysis, model development, and evaluation using Python.',
  NULL,
  NULL,
  NULL,
  ARRAY['Python', 'Machine Learning', 'Supervised Learning', 'Data Analysis', 'Data Preprocessing'],
  'backend'
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  live_url = EXCLUDED.live_url,
  github_url = EXCLUDED.github_url,
  tags = EXCLUDED.tags,
  category = EXCLUDED.category;

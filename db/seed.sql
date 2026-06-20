INSERT INTO photos (title, description, image_url, created_at) VALUES
('Moonlit Geometry', 'A study in cool tones, architecture, and soft starlit outlines.', 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80', NOW()),
('Quiet Harbor', 'Muted reflections and distant light create a cinematic evening stillness.', 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80', NOW()),
('Velvet Alley', 'A narrow street illuminated by hazy neon, capturing mood and texture.', 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80', NOW()),
('Sound of Rain', 'Movement traced across glass in a metropolitan midnight scene.', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80', NOW()),
('Ocean Frame', 'A sunrise silhouette that balances light and shape with gentle motion.', 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80', NOW());

INSERT INTO comments (photo_id, user_name, comment_text) VALUES
(1, 'Ava', 'The atmosphere in this frame is incredible.'),
(1, 'Liam', 'That lighting makes the mood feel cinematic.'),
(3, 'Mia', 'I love the neon textures here.'),
(4, 'Noah', 'This captures movement beautifully.');

INSERT INTO books (slug, title, author, synopsis, cover_url, category, price_dzd, price_eur, price_usd, has_print_edition, is_bundle, rating_avg, rating_count) VALUES
('wrath-and-rose', 'Wrath & Rose', 'V. Noire', 'A crimson-soaked tale of forbidden love between a mafia heiress and the assassin sworn to kill her. Every rose has thorns; every vow, a bullet waiting to be fired.', '/placeholder.png', 'Dark Romance', '1200.00', '4.99', '5.99', true, false, '4.80', 214),
('velvet-vendetta', 'Velvet Vendetta', 'V. Noire', 'Betrayal wears velvet in this second novel of the Wrath & Rose saga, where loyalty is currency and love is the deadliest weapon of all.', '/placeholder.png', 'Dark Romance', '1200.00', '4.99', '5.99', true, false, '4.70', 158),
('gilded-thorns', 'Gilded Thorns', 'V. Noire', 'A gothic tale of obsession set in a crumbling estate, where gold-plated secrets bloom like poison roses under a blood moon.', '/placeholder.png', 'Gothic Romance', '1000.00', '3.99', '4.99', true, false, '4.60', 97),
('the-loaded-heart', 'The Loaded Heart', 'V. Noire', 'She loaded the gun. He loaded the promise. A short novella of vengeance, longing, and one impossible choice.', '/placeholder.png', 'Novella', '600.00', '2.49', '2.99', false, false, '4.50', 44),
('wrath-and-rose-collectors-bundle', 'Wrath & Rose: Collector''s Bundle', 'V. Noire', 'The complete saga in one luxury bundle — Wrath & Rose, Velvet Vendetta, and Gilded Thorns, together at last.', '/placeholder.png', 'Bundle', '2800.00', '10.99', '12.99', true, true, '4.90', 61)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO chapters (book_id, index, title, content, is_preview)
SELECT b.id, c.idx, c.title, c.content, c.is_preview
FROM books b
JOIN (VALUES
  ('wrath-and-rose', 1, 'The Red Door', 'The mansion smelled of gunpowder and old roses. Elira stepped through the red door knowing she would not leave the way she came in...', true),
  ('wrath-and-rose', 2, 'A Vow in Crimson', 'He knelt before her, blade in one hand, rose in the other, and whispered a vow that sounded far too much like a threat...', false),
  ('wrath-and-rose', 3, 'The Thorn Beneath the Silk', 'Every dress she owned hid a blade. Every smile she gave hid a plan. Tonight, both would be needed...', false),
  ('velvet-vendetta', 1, 'Ashes of the Old House', 'The family estate burned once before, and Cassia swore it would never happen again — not while she still drew breath...', true),
  ('gilded-thorns', 1, 'The Blood Moon Ball', 'Under the gilded chandeliers, masks hid more than faces. They hid the killers among the guests...', true)
) AS c(slug, idx, title, content, is_preview) ON c.slug = b.slug
ON CONFLICT DO NOTHING;

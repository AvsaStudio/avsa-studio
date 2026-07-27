import { readFile } from 'node:fs/promises';
import { db } from './client.js';

try {
  const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
  await db.query(schema);
  await db.query(`
    INSERT INTO services (name, description, duration_minutes, price_cents)
    SELECT * FROM (VALUES
      ('Editorial portrait', 'A guided editorial portrait session.', 120, 65000),
      ('Brand story', 'A considered image library for your brand.', 240, 140000),
      ('Intimate event', 'Quiet coverage of meaningful gatherings.', 360, 185000),
      ('Studio rental', 'Private access to the Avsa studio.', 120, 30000)
    ) AS seed(name, description, duration_minutes, price_cents)
    WHERE NOT EXISTS (SELECT 1 FROM services)
  `);
  await db.query(`
    INSERT INTO locations (name, address, city, description)
    SELECT * FROM (VALUES
      ('Avsa Studio — Brooklyn', 'Brooklyn, NY', 'New York', 'North-facing natural light studio.'),
      ('On location — NYC', NULL, 'New York', 'A location selected for your story.')
    ) AS seed(name, address, city, description)
    WHERE NOT EXISTS (SELECT 1 FROM locations)
  `);
  console.log('Database schema and seed data are ready.');
} finally {
  await db.end();
}

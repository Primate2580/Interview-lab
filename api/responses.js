import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  if (!process.env.ADMIN_KEY || req.headers['x-admin-key'] !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  try {
    await sql`CREATE TABLE IF NOT EXISTS responses (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      created_at timestamptz DEFAULT now(),
      grp text NOT NULL,
      region text NOT NULL,
      answers jsonb NOT NULL,
      notes text DEFAULT ''
    )`;

    if (req.method === 'GET') {
      const rows = await sql`SELECT id, created_at, grp AS "group", region, answers, notes
                             FROM responses ORDER BY created_at DESC`;
      return res.status(200).json(rows);
    }
    if (req.method === 'POST') {
      const { group, region, answers, notes } = req.body || {};
      if (!group || !region || typeof answers !== 'object') return res.status(400).json({ error: 'bad body' });
      const [row] = await sql`INSERT INTO responses (grp, region, answers, notes)
        VALUES (${group}, ${region}, ${JSON.stringify(answers)}::jsonb, ${notes || ''}) RETURNING id`;
      return res.status(201).json(row);
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM responses WHERE id = ${req.query.id}::uuid`;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server error' });
  }
}

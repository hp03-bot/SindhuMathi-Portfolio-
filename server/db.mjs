import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'server', 'data', 'portfolio.sqlite');

export function createDatabase(dbPath = process.env.DATABASE_PATH || DEFAULT_DB_PATH) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'read', 'replied', 'archived')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_inquiries_email ON inquiries(email);
  `);

  const insertStmt = db.prepare(`
    INSERT INTO inquiries (name, email, phone, subject, message, status)
    VALUES (?, ?, ?, ?, ?, 'new')
  `);

  const findDuplicateStmt = db.prepare(`
    SELECT id FROM inquiries
    WHERE lower(email) = lower(?)
      AND subject = ?
      AND message = ?
      AND datetime(created_at) >= datetime('now', '-10 minutes')
    LIMIT 1
  `);

  const getByIdStmt = db.prepare(`SELECT * FROM inquiries WHERE id = ?`);

  const updateStatusStmt = db.prepare(`
    UPDATE inquiries
    SET status = ?, updated_at = datetime('now')
    WHERE id = ?
  `);

  const deleteStmt = db.prepare(`DELETE FROM inquiries WHERE id = ?`);

  return {
    raw: db,
    findRecentDuplicate({ email, subject, message }) {
      return findDuplicateStmt.get(email, subject, message) ?? null;
    },
    createInquiry({ name, email, phone, subject, message }) {
      const result = insertStmt.run(name, email, phone || null, subject, message);
      return getByIdStmt.get(result.lastInsertRowid);
    },
    listInquiries({ search = '', status = 'all', sort = 'newest' }) {
      const clauses = [];
      const params = [];

      if (status && status !== 'all') {
        clauses.push('status = ?');
        params.push(status);
      }

      if (search.trim()) {
        clauses.push('(lower(name) LIKE ? OR lower(email) LIKE ? OR lower(subject) LIKE ?)');
        const pattern = `%${search.trim().toLowerCase()}%`;
        params.push(pattern, pattern, pattern);
      }

      const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
      const orderBy = sort === 'oldest' ? 'ASC' : 'DESC';

      return db
        .prepare(`SELECT * FROM inquiries ${where} ORDER BY datetime(created_at) ${orderBy}, id ${orderBy}`)
        .all(...params);
    },
    updateStatus(id, status) {
      const info = updateStatusStmt.run(status, id);
      if (info.changes === 0) return null;
      return getByIdStmt.get(id);
    },
    deleteInquiry(id) {
      const info = deleteStmt.run(id);
      return info.changes > 0;
    },
    getAnalytics() {
      const totals = db
        .prepare(`
          SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS unread,
            SUM(CASE WHEN status = 'read' THEN 1 ELSE 0 END) AS readCount,
            SUM(CASE WHEN status = 'replied' THEN 1 ELSE 0 END) AS replied,
            SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) AS archived,
            SUM(CASE WHEN strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now') THEN 1 ELSE 0 END) AS thisMonth
          FROM inquiries
        `)
        .get();

      const statusDistribution = db
        .prepare(`
          SELECT status, COUNT(*) AS count
          FROM inquiries
          GROUP BY status
        `)
        .all();

      const monthlyTrend = db
        .prepare(`
          SELECT strftime('%Y-%m', created_at) AS month, COUNT(*) AS count
          FROM inquiries
          GROUP BY month
          ORDER BY month ASC
          LIMIT 12
        `)
        .all();

      return {
        total: Number(totals?.total ?? 0),
        thisMonth: Number(totals?.thisMonth ?? 0),
        unread: Number(totals?.unread ?? 0),
        read: Number(totals?.readCount ?? 0),
        replied: Number(totals?.replied ?? 0),
        archived: Number(totals?.archived ?? 0),
        statusDistribution: statusDistribution.map((row) => ({
          status: String(row.status),
          count: Number(row.count),
        })),
        monthlyTrend: monthlyTrend.map((row) => ({
          month: String(row.month),
          count: Number(row.count),
        })),
      };
    },
  };
}

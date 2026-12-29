import { query } from '../db/pool.js';
import type { UserRow } from './types.js';

// In-memory store for testing
const users = new Map<string, UserRow>();
let userIdCounter = 1;

export async function findByEmail(email: string): Promise<UserRow | null> {
  for (const user of users.values()) {
    if (user.email === email) {
      return user;
    }
  }
  try {
    const result = await query<UserRow>(
      'SELECT * FROM users WHERE email = $1',
      [email],
    );
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function findById(id: string): Promise<UserRow | null> {
  if (users.has(id)) {
    return users.get(id)!;
  }
  try {
    const result = await query<UserRow>(
      'SELECT * FROM users WHERE id = $1',
      [id],
    );
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function create(email: string, passwordHash: string): Promise<UserRow> {
  const id = crypto.randomUUID ? crypto.randomUUID() : `user_${userIdCounter++}`;
  const user: UserRow = {
    id,
    email,
    password_hash: passwordHash,
    created_at: new Date(),
  };
  users.set(id, user);
  try {
    const result = await query<UserRow>(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING *`,
      [email, passwordHash],
    );
    return result.rows[0];
  } catch {
    return user;
  }
}

export function getAllUsers() {
  return Array.from(users.values());
}

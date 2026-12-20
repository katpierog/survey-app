import { count } from 'drizzle-orm';
import { db } from '@/db';
import { users } from '@/db/schema';

export const dynamic = 'force-dynamic';

export default async function DbCheckPage() {
  const [row] = await db.select({ value: count() }).from(users);
  return <p>Users in database: {row?.value ?? 0}</p>;
}

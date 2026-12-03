import { createClient } from '@supabase/supabase-js';
import { products, categories } from '../data/products';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const client = createClient(
  supabaseUrl || 'https://demo.invalid',
  supabaseAnonKey || 'demo'
);

// Modo demo: si la base no responde en unos segundos, las lecturas salen de
// src/data/products.js y las escrituras devuelven un error.
let availability;
export function isDbAvailable() {
  if (!availability) {
    availability = (async () => {
      if (!supabaseUrl || !supabaseAnonKey) return false;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(`${supabaseUrl}/rest/v1/categories?select=id&limit=1`, {
          headers: { apikey: supabaseAnonKey },
          signal: controller.signal,
        });
        return res.ok;
      } catch {
        return false;
      } finally {
        clearTimeout(timer);
      }
    })();
  }
  return availability;
}

const localTables = { products, categories };
const demoError = { message: 'Modo demo: los cambios no se guardan.' };

class DemoQuery {
  constructor(table) {
    this.table = table;
    this.steps = [];
  }

  record(method, args) {
    this.steps.push([method, args]);
    return this;
  }

  select(...a) { return this.record('select', a); }
  eq(...a) { return this.record('eq', a); }
  order(...a) { return this.record('order', a); }
  limit(...a) { return this.record('limit', a); }
  single(...a) { return this.record('single', a); }
  insert(...a) { return this.record('insert', a); }
  update(...a) { return this.record('update', a); }
  delete(...a) { return this.record('delete', a); }

  async run() {
    if (await isDbAvailable()) {
      let query = client.from(this.table);
      for (const [method, args] of this.steps) query = query[method](...args);
      return query;
    }
    return this.runLocal();
  }

  runLocal() {
    const writes = ['insert', 'update', 'delete'];
    if (this.steps.some(([method]) => writes.includes(method))) {
      return { data: null, error: demoError };
    }
    let rows = [...(localTables[this.table] || [])];
    let single = false;
    for (const [method, args] of this.steps) {
      if (method === 'eq') rows = rows.filter((row) => String(row[args[0]]) === String(args[1]));
      if (method === 'order') {
        const [column, { ascending = true } = {}] = args;
        rows.sort((a, b) => (a[column] > b[column] ? 1 : -1) * (ascending ? 1 : -1));
      }
      if (method === 'limit') rows = rows.slice(0, args[0]);
      if (method === 'single') single = true;
    }
    if (single) return { data: rows[0] ?? null, error: rows[0] ? null : demoError };
    return { data: rows, error: null };
  }

  then(resolve, reject) {
    return this.run().then(resolve, reject);
  }
}

export const supabase = {
  auth: client.auth,
  storage: client.storage,
  from: (table) => new DemoQuery(table),
};

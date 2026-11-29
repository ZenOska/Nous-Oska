export interface StorageMigration {
  version: number;
  name: string;
  upSql: string[];
}

export interface StorageMigrationDriver {
  getAppliedVersions: () => number[];
  executeMigration: (migration: StorageMigration) => void;
}

export const CORE_MIGRATIONS: StorageMigration[] = [
  {
    version: 1,
    name: 'init_history_and_bookmarks',
    upSql: [
      'CREATE TABLE IF NOT EXISTS history_entries (id TEXT PRIMARY KEY, url TEXT NOT NULL UNIQUE, title TEXT NOT NULL, visit_count INTEGER NOT NULL DEFAULT 1, last_visited_at INTEGER NOT NULL);',
      'CREATE TABLE IF NOT EXISTS bookmarks (id TEXT PRIMARY KEY, parent_id TEXT, type TEXT NOT NULL, title TEXT NOT NULL, url TEXT, position INTEGER NOT NULL, created_at INTEGER NOT NULL);',
    ],
  },
  {
    version: 2,
    name: 'init_downloads_and_preferences',
    upSql: [
      'CREATE TABLE IF NOT EXISTS downloads (id TEXT PRIMARY KEY, url TEXT NOT NULL, filename TEXT NOT NULL, state TEXT NOT NULL, received_bytes INTEGER NOT NULL, total_bytes INTEGER NOT NULL, started_at INTEGER NOT NULL);',
      'CREATE TABLE IF NOT EXISTS preferences (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at INTEGER NOT NULL);',
    ],
  },
];

/**
 * Applies versioned storage migrations in strict ascending order.
 */
export class MigrationRunner {
  public validateMigrations(migrations: StorageMigration[]): StorageMigration[] {
    const seen = new Set<number>();
    const sorted = [...migrations].sort((a, b) => a.version - b.version);

    for (const m of sorted) {
      if (!Number.isInteger(m.version) || m.version <= 0) {
        throw new Error(`Invalid migration version: ${m.version}`);
      }
      if (seen.has(m.version)) {
        throw new Error(`Duplicate migration version: ${m.version}`);
      }
      seen.add(m.version);
    }

    return sorted;
  }

  public runPending(
    driver: StorageMigrationDriver,
    migrations: StorageMigration[] = CORE_MIGRATIONS,
  ): number[] {
    const ordered = this.validateMigrations(migrations);
    const applied = new Set(driver.getAppliedVersions());
    const executedVersions: number[] = [];

    for (const migration of ordered) {
      if (applied.has(migration.version)) {
        continue;
      }
      driver.executeMigration(migration);
      applied.add(migration.version);
      executedVersions.push(migration.version);
    }

    return executedVersions;
  }
}

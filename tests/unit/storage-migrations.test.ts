import { describe, expect, it } from 'vitest';
import {
  CORE_MIGRATIONS,
  MigrationRunner,
  type StorageMigrationDriver,
} from '../../src/main/storage/migrations.js';

describe('MigrationRunner (#44)', () => {
  it('applies pending migrations in ascending order and skips already-applied versions', () => {
    const applied = [1];
    const executed: number[] = [];
    const driver: StorageMigrationDriver = {
      getAppliedVersions: () => applied,
      executeMigration: (m) => {
        applied.push(m.version);
        executed.push(m.version);
      },
    };

    const runner = new MigrationRunner();
    expect(runner.runPending(driver, CORE_MIGRATIONS)).toEqual([2]);
    expect(executed).toEqual([2]);
    expect(runner.runPending(driver, CORE_MIGRATIONS)).toEqual([]);
  });

  it('rejects duplicate or non-positive migration versions', () => {
    const runner = new MigrationRunner();
    expect(() =>
      runner.validateMigrations([
        { version: 1, name: 'a', upSql: [] },
        { version: 1, name: 'b', upSql: [] },
      ]),
    ).toThrow(/Duplicate migration version/);

    expect(() =>
      runner.validateMigrations([{ version: 0, name: 'bad', upSql: [] }]),
    ).toThrow(/Invalid migration version/);
  });
});

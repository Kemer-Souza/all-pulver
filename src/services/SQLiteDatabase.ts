import * as SQLite from "expo-sqlite";

// No Expo 51 (expo-sqlite v14+), utilizamos openDatabaseSync
export const db = SQLite.openDatabaseSync("database.sqlite");

/**
 * Wrapper para manter compatibilidade com o código antigo enquanto usa a nova API do Expo 51.
 */
export const executeTransaction = async (
  sql: string,
  values: any[] = []
): Promise<any> => {
  const normalizedSql = sql.trim().toUpperCase();

  try {
    if (normalizedSql.startsWith("SELECT")) {
      const rows = await db.getAllAsync(sql, ...values);
      return {
        rows: {
          _array: rows,
          length: rows.length,
          item: (idx: number) => rows[idx]
        },
      };
    } else {
      const result = await db.runAsync(sql, ...values);
      return {
        insertId: result.lastInsertRowId,
        rowsAffected: result.changes,
        rows: {
          _array: [],
          length: 0,
          item: () => null
        }
      };
    }
  } catch (error) {
    console.error("SQLite Error:", error);
    throw error;
  }
};

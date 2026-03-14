import { executeTransaction } from "./SQLiteDatabase";
import { Fazenda } from "../types/domain";

export default class FazendasRepository {
  constructor() {
    this.up();
  }

  public async up() {
    await executeTransaction(
      "CREATE TABLE IF NOT EXISTS fazendas (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, qtdTalhoes INTEGER);"
    );
  }

  public async down() {
    await executeTransaction("DROP TABLE IF EXISTS fazendas;");
  }

  public async create(fazenda: Fazenda) {
    const result = await executeTransaction(
      "INSERT INTO fazendas (name, qtdTalhoes) values (?, ?);",
      [fazenda.name, fazenda.qtdTalhoes]
    );
    return result.insertId;
  }

  public async all(): Promise<Fazenda[]> {
    const result = await executeTransaction("SELECT * FROM fazendas");
    return result.rows._array;
  }
}

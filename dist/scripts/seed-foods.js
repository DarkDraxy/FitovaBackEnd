"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BetterSqlite3 = require("better-sqlite3");
const fs = require("fs");
const path = require("path");
const FOODS = [
    { name: 'Pollo a la plancha', caloriesPer100g: 165, unit: 'g' },
    { name: 'Arroz integral', caloriesPer100g: 111, unit: 'g' },
    { name: 'Huevo cocido', caloriesPer100g: 155, unit: 'g' },
    { name: 'Avena', caloriesPer100g: 389, unit: 'g' },
    { name: 'Plátano', caloriesPer100g: 89, unit: 'g' },
    { name: 'Salmón', caloriesPer100g: 208, unit: 'g' },
    { name: 'Brócoli', caloriesPer100g: 34, unit: 'g' },
    { name: 'Manzana', caloriesPer100g: 52, unit: 'g' },
    { name: 'Yogurt griego', caloriesPer100g: 59, unit: 'g' },
    { name: 'Almendras', caloriesPer100g: 579, unit: 'g' },
];
function seedFoods() {
    const dbPath = process.env.FOOD_CATALOG_DB ?? path.join(process.cwd(), 'data', 'foods.db');
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    const db = new BetterSqlite3(dbPath);
    db.exec(`
    CREATE TABLE IF NOT EXISTS food_catalog (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      calories_per_100g REAL NOT NULL,
      unit TEXT NOT NULL DEFAULT 'g'
    );
  `);
    const count = db
        .prepare('SELECT COUNT(*) as total FROM food_catalog')
        .get();
    if (count.total > 0) {
        console.log(`Catálogo ya poblado (${count.total} alimentos). No se insertaron duplicados.`);
        db.close();
        return;
    }
    const insert = db.prepare('INSERT INTO food_catalog (name, calories_per_100g, unit) VALUES (?, ?, ?)');
    const tx = db.transaction((items) => {
        for (const item of items) {
            insert.run(item.name, item.caloriesPer100g, item.unit);
        }
    });
    tx(FOODS);
    db.close();
    console.log(`Catálogo de alimentos poblado correctamente (${FOODS.length} alimentos).`);
}
try {
    seedFoods();
}
catch (err) {
    console.error(err);
    process.exit(1);
}
//# sourceMappingURL=seed-foods.js.map
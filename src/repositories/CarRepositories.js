const db = require('../config/mysql');
const Car = require('../models/carModel');

//LISTAR TODOS
async function getAllCars() {
    const [rows] = await db.query('SELECT * FROM carros');

    return rows.map(row => 
        new Car(row.id, row.modelo, row.marca, row.ano)
    );
}

//BUSCAR POR ID
async function getCarById(id) {
    const [rows] = await db.query('SELECT * FROM carros WHERE id = ?', [id]);

    if (rows.length === 0) {
        return null;
    }

    const row = rows[0];
    return new Car(row.id, row.modelo, row.marca, row.ano);
}

//CRIAR
async function createCar(modelo, marca, ano) {
    const [result] = await db.query(
        'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
        [modelo, marca, ano]
    );

    return new Car(result.insertId, modelo, marca, ano);
}

//UPDATE
async function updateCar(id, modelo, marca, ano) {
    const [result] = await db.query(
        'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
        [modelo, marca, ano, id]
    );

    return result.affectedRows > 0;
}

//DELETE
async function deleteCar(id) {
    const [result] = await db.query(
        'DELETE FROM carros WHERE id = ?',
        [id]
    );

    return result.affectedRows > 0;
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};
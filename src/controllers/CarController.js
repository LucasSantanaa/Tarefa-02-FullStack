const CarRepository = require('../repositories/CarRepositories')

//LISTAR TODOS
async function listCars(req, res) {
    try {
        const cars = await CarRepository.getAllCars();
        res.json(cars);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao listar carros' });
    }
}

//BUSCAR POR ID
async function getCar(req, res) {
    try {
        const { id } = req.params;

        const car = await CarRepository.getCarById(id);

        if (!car) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }

        res.json(car);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar carro' });
    }
}

//POST
async function createCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;

        const newCar = await CarRepository.createCar(modelo, marca, ano);

        res.status(201).json(newCar);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar carro' });
    }
}

//PUT
async function updateCar(req, res) {
    try {
        const { id } = req.params;
        const { modelo, marca, ano } = req.body;

        const updated = await CarRepository.updateCar(id, modelo, marca, ano);

        if (!updated) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }

        res.json({ message: 'Carro atualizado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar carro' });
    }
}

//DELETE
async function deleteCar(req, res) {
    try {
        const { id } = req.params;

        const deleted = await CarRepository.deleteCar(id);

        if (!deleted) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }

        res.json({ message: 'Carro deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar carro' });
    }
}

module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};
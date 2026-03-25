const express = require('express');
const router = express.Router();
const CarController = require('../controllers/CarController');

router.get('/', CarController.listCars);
router.get('/:id', CarController.getCar);
router.post('/', CarController.createCar);
router.put('/:id', CarController.updateCar);
router.delete('/:id', CarController.deleteCar);

module.exports = router;
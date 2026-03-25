const express = require('express');
const router = express.Router();

const userController = require("../controllers/userController");
const validateUser = require('../middlewares/validateuser');

// GET listar todos
router.get('/', userController.listUsers);

// GET por ID
router.get('/:id', userController.getUser);

// POST criar
router.post('/', validateUser, userController.createUser);

// PUT atualizar
router.put('/:id', userController.updateUser);

// DELETE
router.delete('/:id', userController.deleteUser);

module.exports = router;
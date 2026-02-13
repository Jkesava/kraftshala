const express = require('express');
const { createUser, getUserById } = require('../interface/user.controller');
const { validateUserCreate } = require('../dto/user.dto');

const router = express.Router();

router.post('/', validateUserCreate, createUser);
router.get('/:id', getUserById);

module.exports = router;

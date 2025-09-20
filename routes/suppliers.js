const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { requireLogin } = require('../middleware/auth');

router.get('/', requireLogin, supplierController.index);
router.get('/new', requireLogin, supplierController.form);
router.post('/', requireLogin, supplierController.create);
router.get('/:id/edit', requireLogin, supplierController.editForm);
router.post('/:id/edit', requireLogin, supplierController.update);
router.post('/:id/delete', requireLogin, supplierController.delete);

module.exports = router;
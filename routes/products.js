const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { requireLogin } = require('../middleware/auth');

router.get('/', requireLogin, productController.index);
router.get('/new', requireLogin, productController.form);
router.post('/', requireLogin, productController.create);
router.get('/:id/edit', requireLogin, productController.editForm);
router.post('/:id/edit', requireLogin, productController.update);
router.post('/:id/delete', requireLogin, productController.delete);

module.exports = router;
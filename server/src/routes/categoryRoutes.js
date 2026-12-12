const express = require('express');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', getCategories);
router.post('/', protectAdmin, requireRole('super_admin', 'admin'), createCategory);
router.put('/:id', protectAdmin, requireRole('super_admin', 'admin'), updateCategory);
router.delete('/:id', protectAdmin, requireRole('super_admin', 'admin'), deleteCategory);

module.exports = router;

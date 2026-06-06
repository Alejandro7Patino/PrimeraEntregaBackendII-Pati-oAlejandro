const { Router } = require('express');
const { passportCall, authorization } = require('../middlewares/auth.middleware');
const { getAll, getById, create, update, remove } = require('../controllers/products.controller');

const router = Router();

// GET /api/products — público
router.get('/',      getAll);
router.get('/:pid',  getById);

// Solo el admin puede crear, actualizar y eliminar productos
router.post('/',     passportCall('jwt'), authorization('admin'), create);
router.put('/:pid',  passportCall('jwt'), authorization('admin'), update);
router.delete('/:pid', passportCall('jwt'), authorization('admin'), remove);

module.exports = router;

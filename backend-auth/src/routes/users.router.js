const { Router } = require('express');
const { passportCall, authorization } = require('../middlewares/auth.middleware');
const { getAll, getById, create, update, remove } = require('../controllers/users.controller');

const router = Router();

// GET /api/users — solo admins
router.get('/',      passportCall('jwt'), authorization('admin'), getAll);

// GET /api/users/:uid
router.get('/:uid',  passportCall('jwt'), getById);

// POST /api/users — solo admins
router.post('/',     passportCall('jwt'), authorization('admin'), create);

// PUT /api/users/:uid — solo admins
router.put('/:uid',  passportCall('jwt'), authorization('admin'), update);

// DELETE /api/users/:uid — solo admins
router.delete('/:uid', passportCall('jwt'), authorization('admin'), remove);

module.exports = router;

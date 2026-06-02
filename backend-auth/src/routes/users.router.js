const { Router } = require('express');
const { passportCall, authorization } = require('../middlewares/auth.middleware');
const { getAll, getById, create, update, remove } = require('../controllers/users.controller');

const router = Router();

// GET /api/users — solo admins
router.get('/', passportCall('jwt'), authorization('admin'), getAll);

// GET /api/users/:uid
router.get('/:uid', passportCall('jwt'), getById);

// POST /api/users
router.post('/', create);

// PUT /api/users/:uid
router.put('/:uid', passportCall('jwt'), update);

// DELETE /api/users/:uid — solo admins
router.delete('/:uid', passportCall('jwt'), authorization('admin'), remove);

module.exports = router;

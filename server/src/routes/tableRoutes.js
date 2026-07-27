import { Router } from 'express';
import tableController from '../controllers/tableController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createTableValidator,
  updateTableValidator,
  tableQueryValidator,
  tableIdParamValidator,
} from '../validators/tableValidator.js';

const router = Router();

// Protect all table endpoints with JWT
router.use(authenticate);

router.get(
  '/',
  tableQueryValidator,
  tableController.getAll
);

router.get(
  '/:id',
  tableIdParamValidator,
  tableController.getOne
);

router.post(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  createTableValidator,
  tableController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.WAITER),
  updateTableValidator,
  tableController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  tableIdParamValidator,
  tableController.delete
);

export default router;

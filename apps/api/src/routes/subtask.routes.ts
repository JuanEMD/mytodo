import { Router } from 'express';
import * as subtaskController from '../controllers/subtask.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createSubtaskSchema, updateSubtaskSchema } from '../schemas/task.schemas.js';

const router: Router = Router();

router.use(authMiddleware);

router.post('/tasks/:id/subtasks', validate(createSubtaskSchema), subtaskController.create);
router.patch('/:id', validate(updateSubtaskSchema), subtaskController.update);
router.delete('/:id', subtaskController.remove);

export { router as subtaskRoutes };

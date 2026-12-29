import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createTaskSchema, updateTaskSchema, taskIdParamSchema } from '../schemas/task.schemas.js';

const router: Router = Router();

router.use(authMiddleware);

router.get('/', taskController.list);
router.get('/:id', validate(taskIdParamSchema), taskController.get);
router.post('/', validate(createTaskSchema), taskController.create);
router.patch('/:id', validate(updateTaskSchema), taskController.update);
router.delete('/:id', validate(taskIdParamSchema), taskController.remove);

export { router as taskRoutes };

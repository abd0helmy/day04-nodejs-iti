import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/task.controller.js';
import {
  createTaskValidator,
  updateTaskValidator,
  taskIdParamValidator,
} from '../validators/task.validator.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', taskIdParamValidator, getTaskById);
router.post('/', createTaskValidator, createTask);
router.put('/:id', updateTaskValidator, updateTask);
router.delete('/:id', taskIdParamValidator, deleteTask);

export default router;


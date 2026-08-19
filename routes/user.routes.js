import { Router } from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/user.controller.js';
import {
  createUserValidator,
  updateUserValidator,
  userIdParamValidator,
} from '../validators/user.validator.js';

const router = Router();

router.get('/', getUsers);
router.get('/:id', userIdParamValidator, getUserById);
router.post('/', createUserValidator, createUser);
router.put('/:id', updateUserValidator, updateUser);
router.delete('/:id', userIdParamValidator, deleteUser);

export default router;


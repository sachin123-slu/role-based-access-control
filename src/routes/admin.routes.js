const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  searchUsers
} = require("../controller/admin.controller");

const authMiddleware = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");
const { validateCreateUser, validateUpdateUser } = require("../middlewares/validation.middleware");

router.use(authMiddleware);
router.use(authorizeRoles("admin"));

router.get("/users", getAllUsers);
router.get("/users/search", searchUsers);
router.post("/users", validateCreateUser, createUser);
router.get("/users/:id", getUserById);
router.put("/users/:id", validateUpdateUser, updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;

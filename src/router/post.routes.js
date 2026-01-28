const { Router } = require("express");
const userController = require("../controller/user.controller");

const userRouter = Router();

userRouter.post("/create",userController.CREATE_USER);
userRouter.get("/all", userController.GET_USERS);
userRouter.route("/:id")
.get( userController.GET_USER)
.delete( userController.DELETE_USER)
.post( userController.UPDATE_USER)


module.exports = userRouter;
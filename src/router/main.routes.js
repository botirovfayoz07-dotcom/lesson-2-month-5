const { Router } = require("express");
const userRouter = require("./post.routes");

const mainRouter = Router();

mainRouter.use("/users", userRouter)

module.exports = mainRouter;
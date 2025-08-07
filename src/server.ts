import express from "express";
import { setupUser } from "./users/infrastructure/setup/user.setup";

const app = express();

setupUser(app)

app.listen(3000, function () {
  console.log('server running')
})
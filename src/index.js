const express = require("express");
const connectDb = require("./config/database");
const UserModel = require("./model/user");
const app = express();
app.use(express.json());

app.post(
  "/user/",
  (req, res, next) => {
    const safeQuery = { ...req.query };
    const safeBody = { ...req.body };
    console.log("Route Param:", req.params);
    console.log("Body:", req.body);
    console.log("Query:", req.query);
    next();
  },
  async (req, res) => {
    try {
      const user = new UserModel(req.body);
      await user.save();
      res.send({
        message: "user added successfully",
        query: req.query,
        body: req.body,
        params: req.params,
      });
    } catch (error) {
      res.status(500).send("something went wrong");
    }
  }
);
app.get("/user", async (req, res, next) => {
  const user = await UserModel.find({});
  res.send({
    user: user,
  });
});
app.get("/user/:emailId", async (req, res, next) => {
  const user = await UserModel.findOne({ emailId: req.params.emailId });
  res.send({
    user: user,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`listening on port ${process.env.PORT}`);
});

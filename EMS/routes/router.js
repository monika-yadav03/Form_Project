import express from "express";
import users from "../data.js";
import { Router } from "express";

const router = Router();

router.get("/users", (req, res) => {
  return res.status(200).json({ msg: "All Users", users: users });
});

router.get("/users/:name", (req, res) => {
  const found = users.some((user) => user.name === req.params.name);

  if (found) {
    const user = users.filter((user) => user.name === req.params.name);
    return res.status(200).json({ msg: "User Found", user: user });
  } else {
    return res
      .status(404)
      .json({ msg: `No user found with the name of ${req.params.name}` });
  }
});

router.post("/user", (req, res) => {
  console.log(req.body);
  const { name, city, email, password, phone } = req.body;
  const verifyemail = users.find((value) => {
    return value.email == email;
  });
  if (verifyemail) {
    return res.status(404).json({ msg: "this user already exist" });
  }
  const user = { name, city, email, password, phone };
  users.push(user);
  return res
    .status(202)
    .json({ msg: `User Created Successfully`, data: users });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((value) => {
    return value.email == email && value.password == password;
  });
  console.log(user);
  if (!user) {
    return res.status(401).json({ msg: "No user found, please signup" });
  } else {
    return res.status(200).json({ msg: "User Found", users: user });
  }
});

export default router;

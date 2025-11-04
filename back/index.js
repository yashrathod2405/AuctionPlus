const con = require("./connection");
const express = require("express");
const app = express();
const port = 4005;
const cors = require("cors");
app.use(cors());
app.use(express.json());
const path = require("path");

// sign up api
app.post("/signup", (req, res) => {
  const data = [
    {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      password: req.body.password,
      confrimPassword: req.body.confrimPassword,
    },
  ];
  if (req.body.password === req.body.confrimPassword) {
    con.query("INSERT INTO table1 SET ?", data, (err, result) => {
      if (err) {
        console.log(err);
      } else {
        return res.json({
          success: 1,
          message: "you are sign up successfully",
        });
      }
    });
  } else {
    return res.json({
      success: 0,
      message: "plzz entr both password same",
    });
  }
});

// log in api
app.post("/logins", async (req, res) => {
  const email = req.body.email;

  con.query("SELECT * FROM table1 WHERE email = ? ", email, (err, result) => {
    if (err) {
      console.log(err);
    }
    if (result && result.length > 0) {
      if (req.body.password == result[0].password) {
        return res.json({
          success: 1,
          message: "you log in successfully",
          data: result,
        });
      } else {
        return res.json({
          success: 0,
          message: "password is wrong",
        });
      }
    } else {
      // console.log(result)
      return res.json({
        success: 0,
        message: "email is not found",
      });
    }
  });
});

app.listen(port, () => console.log(`port is running on ${port}`));

const mysql = require("mysql");

var con = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"db"
});

con.connect((err)=>{
    if(err){
        console.log("the error in database coneection:", err);
    }
    else{
        console.log("Db connected successfully")
    }
})

module.exports=con;
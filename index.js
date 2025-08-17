const { faker } = require('@faker-js/faker');
const mysql     = require("mysql2");
const express=require("express");
const app=express();
const path=require("path");
const { count } = require('console');
const { use } = require('react');
const methodOvrride=require("method-override");

app.use(methodOvrride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  database : 'delta_app',
  password: 'TELEnor@123'
});
// let q="SHOW TABLES";

// let q="INSERT INTO user (id,username,email,password) VALUES(?,?,?,?)";
// let q="INSERT INTO user (id,username,email,password) VALUES ?";
// let users=[
//  ["123b","123_newuserb","abc@gmail.comb","abcb"],
//  ["123c","123_newuserc","abc@gmail.comc","abcc"]
// ];
let getRandomUser=()=> {
  return [
    faker.string.uuid(),
    faker.internet.username(), // before version 9.1.0, use userName()
    faker.internet.email(),
    faker.internet.password(),
  ];
}
// let data=[];
// for(let i=1;i<=100;i++){
//     data.push(getRandomUser());
// }

// try{
// connection.query(q,[data],(err,result)=>{
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
// })
// } catch (err){
//  console.log(err);
// }
// connection.end();

//Home Route
app.get("/", (req, res) => {
    let q = "SELECT count(*) AS cnt FROM user";
    connection.query(q, (err, result) => {
        if (err) {
            console.error(err);
            return res.send("Some error in DB");
        }
        let count = result[0].cnt;  // <-- FIXED HERE
        console.log(count);
        res.render("home.ejs", { count });
    });
});

//Show Route
app.get("/user",(req,res)=>{
    // res.send("success");
    let q= "SELECT * FROM user";
     try{
       connection.query(q,(err,users)=>{
    if (err) throw err;
    // console.log(result);
    // res.send(result);
    res.render("user.ejs",{users});
    
  })
  } catch (err){
  console.log("err");
  res.send("some error in DB");
  }
})


// let createRandomUser=()=> {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     avatar: faker.image.avatar(),
//     password: faker.internet.password(),
//     birthdate: faker.date.birthdate(),
//     registeredAt: faker.date.past(),
//   };
// }

// console.log(createRandomUser());

// let getRandomUser=()=> {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     password: faker.internet.password(),
//   };
// }
// console.log(getRandomUser());

// app.get("/",(req,res)=>{
//     let q="SELECT count(*)FROM user";
//     try{
// connection.query(q,(err,result)=>{
//     if (err) throw err;
//     console.log(result[0]["count(*)"]);
//     // res.send("success");
//     res.render("home.ejs");
//   })
//   } catch (err){
//   console.log("err");
//   res.send("some error in DB");
//   }
// connection.end();
// });

app.listen("8080",()=>{
    console.log("port is listening to port 8080");
});

// try{
// connection.query(q,[users],(err,result)=>{
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
// })
// } catch (err){
//  console.log(err);
// }
// connection.end();

//EDIT route
app.get("/user/:id/edit",(req,res)=>{
//     let {id}=req.params;
//     let q=`SELECT * FROM user WHERE id='${id}'`;
//     // console.log(id);
//      try{
//        connection.query(q,(err,result)=>{
//     if (err) throw err;
//     let user=result[0];
//     console.log(result);
//     res.render("edit.ejs",{user:user});
//   })
//   } catch (err){
//   console.log("err");
//   res.send("some error in DB");
//   }
// })

//UPDATE route

app.patch("/user/:id",(req,res)=>{
    // res.send("updated");
 let {id}=req.params;
    let q=`SELECT * FROM user WHERE id='${id}'`;
     try{
       connection.query(q,(err,result)=>{
    if (err) throw err;
    let user=result[0];
    console.log(result);
    res.send(user);
  })
  } catch (err){
  console.log("err");
  res.send("some error in DB");
  }
})

})
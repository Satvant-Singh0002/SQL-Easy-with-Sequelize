// const mysql=require('mysql2');
// const connection=mysql.createConnection({
//     host :'localhost',
//     user :'root',
//     password :'sat2002',
//     database:'testdb'
// })

// connection.connect((err)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log("connection has been created");


//     const creationQuery=`create table if NOT EXISTS students(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(50),
//     email VARCHAR(50))`

// connection.execute(creationQuery,(err)=>{
//     if(err){
//         console.log(err);
//         connection.end();
//         return;
//     }
//     console.log("table has been created");

// })
// })
// module.exports = connection;

const {Sequelize} = require('sequelize');

 const sequelize =new Sequelize('testdb','root','sat2002',{
    host:'localhost',
    // dialect means which language we are using to connect db
    dialect:'mysql'
});
(async ()=>{try{
    await sequelize.authenticate();
    console.log("connection has been established successfully");

}catch(error){
    console.error("unable to connect to the database",error);
}})
(); // iiffe to function
module.exports = sequelize;
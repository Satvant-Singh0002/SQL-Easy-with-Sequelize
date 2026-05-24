const DB = require("../utils/db-connection");
const addEntries = async (req, res) => {
  try {
    console.log(req.body);
    const { name, email } = req.body;
    const insertQuery = `INSERT INTO students (name, email) VALUES (?,?)`;

    await DB.execute(insertQuery, [name, email]);
    
    console.log("New student inserted:",name,email);
    res
      .status(200)
      .send(`student with name ${name} and email ${email} successfully added `);
  } catch (err) {
    console.log(err);
    res.status(500).send("error while inserting value");
  }
};
const updateEntry =  (req, res) => {
  
    const { id } = req.params;
    const { name,email} = req.body;


    // validation
    if (!id || !name || !email) {
      return res.status(400).send("id, name and email are required");
    }

    const updateQuery = `UPDATE students set name=?, email=? where id=?`;
    DB.execute(updateQuery,[name,email,id],(err,result)=>{
        if(err){
            console.log(err.message);
            res.status(500).send("error while updating value");
            DB.end();
            return;
        }
        if(result.affectedRows === 0){
          res.status(404).send(`student  not found with id ${id}   `);
          return;
        }
        res.status(200).send(`student updated name ${name} and email ${email} successfully`);
        console.log(`student updated with id ${id}`);
        console.log("user updated successfully");
    })

};
const deleteEntry = (req,res)=>{
  const {id} = req.params;
  
  const deleteQuery = `DELETE FROM students where id=?`;
  DB.execute(deleteQuery,[id],(err,result)=>{
    if(err){
            console.log(err.message);
            res.status(500).send("error while deleting value");
            DB.end();
            return;
        }
        if(result.affectedRows === 0){
          res.status(404).send(`student  not found with id ${id}   `);
          return;
        }
        res.status(200).send(`student with id ${id} deleted successfully`);
        console.log(`student deleted with id ${id}`);
        console.log("user deleted successfully");

  })
}

module.exports = {
  addEntries,
  updateEntry,
  deleteEntry
};

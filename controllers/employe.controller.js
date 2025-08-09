const UserEmploye = require('../models/employe.model');
const ObjectId = require('mongoose').Types.ObjectId;


module.exports.signUp = async (req , res) => {
   const {nom ,prenom , email , password,poste,dateEmbauche} = req.body

   try{
    const user = await UserEmploye.create({nom , prenom, email , password,poste,dateEmbauche});
    res.status(201).json({user : user._id})
   }catch(err){
    res.status(200).send({err})
   }
};
module.exports.updateEmploye = async (req, res) => {
  const id = req.params.id;

  if (!ObjectId.isValid(id))
    return res.status(400).send('ID inconnu : ' + id);

  try {
    const fields = ['nom', 'prenom', 'email', 'telephone', 'poste', 'dateEmbauche'];
    const employeData = {};

    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'dateEmbauche') {
          employeData[field] = new Date(req.body[field]); // conversion en Date
        } else if (field === 'salaire') {
          employeData[field] = Number(req.body[field]); // conversion en nombre
        } else {
          employeData[field] = req.body[field];
        }
      }
    });

    const updatedEmploye = await UserEmploye.findOneAndUpdate(
      { _id: id },
      { $set: employeData },
      { new: true }
    ).select('-password');

    if (!updatedEmploye) {
      return res.status(404).send('Employé non trouvé');
    }

    return res.status(200).json(updatedEmploye);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};


module.exports.EmployeInfo = async (req, res) => {
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu ' + req.params.id);

    try {
        const docs = await UserEmploye.findById(req.params.id).select('-password');
        if (docs) {
            res.send(docs);
        } else {
            console.log('ID inconnu');
        }
    } catch (err) {
        console.log(err);
    }
};
module.exports.deleteEmploye = async (req , res) =>{
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu ' + req.params.id);

 try{
    await UserEmploye.deleteOne({_id : req.params.id}).exec();
    res.status(200).json({message : "effacer avec succès"});
 }catch(err){
    return res.status(500).json({ message: err });
 }

}
module.exports.getAllUsers = async (req , res)=>{
    const users = await UserEmploye.find().select('-password');
    res.status(200).json(users);
}
const mongoose = require('mongoose');
const { isEmail } = require('validator');
const bcrypt = require('bcrypt');

const employeSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 55,
      trim: true
    },
    prenom: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 55,
      trim: true
    },
    email: {
      type: String,
      required: true,
      validate: [isEmail],
      lowercase: true,
      unique: true,
      trim: true
    },
    telephone: {
      type: String,
      trim: true
    },
    poste: {
      type: String,
      trim: true
    },
    dateEmbauche: {
      type: Date,
      default: Date.now
    },
    salaire: {
      type: Number
    },
    password: {
      type: String,
      required: true,
      max: 1024,
      minlength: 6
    }
  },
  { timestamps: true }
);

// Hash du mot de passe avant sauvegarde
employeSchema.pre("save", async function (next) {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Méthode de connexion
employeSchema.statics.login = async function (email, password) {
  const employe = await this.findOne({ email });
  if (employe) {
    const auth = await bcrypt.compare(password, employe.password);
    if (auth) {
      return employe;
    }
    throw Error('Mot de passe incorrect');
  }
  throw Error('Email incorrect');
};

const EmployeModel = mongoose.model("employe", employeSchema);

module.exports = EmployeModel;

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    phone : {
        type : String , 
        required : true , 
        unique : true,
    },
    name : String ,
    age : String , 
    state : String , 
    gender : String, 
    occupation : String , 
    category : String ,
    landOwnership: Boolean,
    bplStatus: Boolean,
    savedSchemes: [String],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User" , userSchema);

module.exports = User;
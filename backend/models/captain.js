const {Schema, model} = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const captainSchema = new Schema({
    fullname: {
        firstname:{
            type: String,
            required: true
        },
        lastname:{
            type: String,
            required: true
        }
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: true
    },
    status:{
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
   location: {
        ltd: {
            type: Number,
        },
        lng: {
            type: Number,
        }
    },
     socketId: {
        type: String,
        default: null,
    },
    vehicle:{
        color:{
            type: String,
            required: true,
            minlength: [3, 'Color must be at least 3 characters long'],
        },
        type:{
            type: String,
            required: true,
            enum: ['car', 'bike', 'motorcycle'],
            default: 'car'
        },
        numberPlate:{
            type: String,
            required: true,
            unique: true,
        },
        capacity:{
            type: Number,
            required: true,
            min: [1, 'Capacity must be at least 1 person'],
            max: [6, 'Capacity cannot exceed 6 persons']
        },
    }
});

captainSchema.statics.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10);
}

captainSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password,this.password);
}

captainSchema.methods.generateAuthtoken = async function() 
{
    const token  = jwt.sign({id:this._id},process.env.JWT_SECRET);
    return token;
}
const CaptainModel = model('captain',captainSchema);
module.exports = CaptainModel;
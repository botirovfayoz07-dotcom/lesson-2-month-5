const { Schema, model } = require("mongoose");

const userSchema = new Schema({
    username: {
        type: String,
        required : (true, "Username is required !"),
        minlength : 3,
        maxlength : 30
    },
    lastname : {
        type: String,
        required : (true, "Lastname is required !"),
    },
    email: {
        type: String,
        required: (true, "Email is required"),
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Iltimos, to\'g\'ri email manzilini kiriting']
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    age: {
        type: Number,
        min: 18,
        max: 100,
        required: true
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true
    },
},{
    timestamps: true,
    versionKey :false,
});

module.exports= model("users", userSchema);
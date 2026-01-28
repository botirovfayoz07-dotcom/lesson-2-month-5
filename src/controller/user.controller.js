const { globalError, ClientError } = require("shokhijakhon-error-handler");
const UserModel = require("../models/User.model");
const { isValidObjectId } = require("mongoose");
const jwtService = require("../lib/jwt.service");

module.exports= {
    async CREATE_USER (req, res){
        try{
            let newUser = req.body;
            let insertUser = await UserModel.create(newUser);
            let accessToken = jwtService.createToken({user_id: newUser.id})
            return res.status(201).json({massage: "User succesfully created !", status: 201, id: insertUser._id, accessToken})
        }catch(err){
            return globalError(err, res)
        }
    },
    async GET_USERS (req, res){
        try{
            let users = await UserModel.find();
            return res.json(users) 
        }catch(err){
            return globalError(err, res)
        }
    },
    async GET_USER (req, res){
        try{
            let {id} = req.params;
            if(!isValidObjectId(id)) throw new ClientError ("Invalid object id", 400) 
            let findUser = await UserModel.findById(id);
            if (!findUser) throw new ClientError("User not found", 404);
            return res.json(findUser)
        }catch(err){
            return globalError(err, res)
        }
    },
    async UPDATE_USER (req, res){
        try{
            let updateData = req.body;
            let {id} = req.params;
            if(!isValidObjectId(id)) throw new ClientError("Invalid object id", 400)
            let findUser = await UserModel.findById(id);
            if(!findUser) throw new ClientError(" not found", 404);
            await findUser.updateData(updateData);
            return res.json({massage: "User succesfully uptated!", status: 200}) 
        }catch(err){
            return globalError(err, res)
        }
    },
    async DELETE_USER (req, res){
        try{
            let {id} = req.params;
            if(!isValidElement(id)) throw new ClientError("Invalid object id", 400);
            let findUser = await UserModel.findById(id);
            if(!findUser) throw new ClientError("User not found", 404);
            await findUser.deleteOne();
            return res.json({massage: "User succesffully deleted !"})
        }catch(err){
            return globalError(err, res)
        }
    },

}
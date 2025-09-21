import {User} from "../models/user.js";

const getAllUsers = async (req,res)=>{
    try{
        const users = await User.findAll();
        res.status(200).json(users);
    }catch(error){
        console.error("error:",error);
        res.status(500).json({error:"failed to get all users"})

    }
}

const getUserById = async(req,res)=>{
    const {id} = req.params;
    try {
        const user = await User.findByPk(id);
        if(!user){
           return res.status(404).json({error:"user not found"})
        }
        res.status(200).json(user);
    } catch (error) {
        console.log("error:",error);
        res.status(500).json({error:"failed"});
    }
}


const createUser = async(req,res)=>{
    const {name,email} = req.body;
    try {
        if(!name||!email){
            return res.status(400).json({error:"name and email are required"})
        }
        const user = await User.create({name,email});
        res.status(201).json(user);
    } catch (error) {
        console.log("error:",error);
        res.status(500).json({error:" failed to create user"})
    }
}

const updateUser = async (req,res)=>{
    const {id} = req.params;
    const {name,email} = req.body;
    try {
        const user = await User.findByPk(id);
        if(!user){
            return res.status(404).json({error:" User not found"})
        }
        await user.update({name,email})
        res.status(200).json(user)
    } catch (error) {
        console.error("error:",error);
        res.status(500).json({error:"failed"})
    }
}

const deleteUser = async (req,res)=>{
    const {id}= req.params;
    try {
        const user = await User.findByPk(id);
        if(!user){
            return res.status(404).json({error:"not found"});
        }await user.destroy();
        res.status(204).send();
    } catch (error) {
        console.error("error deleting user",error);
                res.status(500).json({error:"Operation failed"})

    }
};


module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
}
import {Post} from "../models/post.js";

const getAllPosts = async (req,res)=>{
    try {
        const posts = await Post.findAll();
        res.status(200).json(posts);
    } catch (error) {
        console.error("error: ",error);
        res.status(500).json({error:"failed"})
    }
}

const getPostById = async(req,res)=>{
    const {id} = req.params;
    try {
        const post = await Post.findByPk(id);
        if(!post){
            return res.status(404).json({error:"post not found"})
        }
        res.status(200).json(post);
    } catch (error) {
        console.log("error:",error);
        res.status(500).json({error:"failed"})
    }
}

const createPost = async(req,res)=>{
    const{title,content} = req.body;
    try {
        if(!title||!content){
            return res.status(400).json({error:"Title and content are required"})
        }
        const post =await Post.create({title,content});
        res.status(201).json(post)
    } catch (error) {
        console.log("error: " ,error);
        res.status(500).json({error:"failed to create post"})
    }
}

const updatePost = async(req,res)=>{
    const{id}=req.params;
    const{title,content}=req.body;
    try {
        const post = await Post.findByPk(id);
        if(!post){
            return res.status(404).json({error:"Post not found"})}
       await post.update({title,content});
        res.status(200).json(post);
        
    } catch (error) {
        console.error("error:",error);
        res.status(500).json({error:"failed"});
    }
}

const deletePost = async(req,res)=>{
    const {id} =req.params;
    try {
        const post = await Post.findByPk(id);
        if(!post){
            return res.status(404).json({error:"not found"});
        }await post.destroy();
        res.status(204).send();
        
    } catch (error) {
        console.error("error deleting post:",error);
        res.status(500).json({error:"Operation failed"})
    }
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
}
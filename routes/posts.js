const express = require('express');

const router = express.Router();
const Category = require('../models/Category')
const Post = require('../models/Posts')

// creating endpoints (getting all posts)

router.get('/', async (req,res) => {
    try {
        const posts = await Post.find();
        res.json(posts)
    } catch(err) {
        res.status(500).send({msg : err.message})
    } 
});

//posting a post
router.post('/', async(req,res) => {
    const post = new Post({
        title : req.body.title,
        content : req.body.content,
        category : req.body.category,
        author : req.body.author,
        image : req.body.image, 
        createdAt : Date.now()
    })
    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({msg: error.message})
    }
})

// Get a single post by Id using api
router.get('/:id', async(req,res) => {
    try {
        const post = await Post.findById(req.params.id)
        if(!post){
            return res.status(404).json({msg : "Post not found"})
        }
        return res.json(post)
    } catch (error) {
        res.status(400).send({msg : error.message})
    }
})

//Edit or update a post
router.put('/:id', async(req,res) => {
    try {
        const post = await Post.findById(req.params.id);
        if(!post){
           return res.status(404).json({msg: 'Post not found'});
        }
        post.title = req.body.title || post.title;
        post.content = req.body.content || post.content;
        post.category = req.body.category || post.category;
        post.author = req.body.author || post.author;
        post.image = req.body.image || post.image;
        post.updatedAt = Date.now();

        const updatedPost = await post.save();
        return res.json(updatedPost)
    } catch (error) {
        res.status(400).json({msg: error.message})
    }
});

// delete a post
router.delete('/:id', async(req,res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        if(!deletedPost){
            return res.status(404).json({msg: 'post not found'})
        }
        res.json({msg : 'Post Deleted'})
    } catch (error) {
        res.status(500).json({msg: error.message})
    }
});

// fetch post by category Id
router.get('/category/:categoryId', async (req,res) => {
    try {
        const categoryId = req.params.categoryId;

        const  categoryExists = await Category.findById(categoryId);
        if(!categoryExists){
            return res.status(404).json({msg: "Invalid categoryId"})
        }

        const posts = await Post.find({category:categoryId}).populate('category');
        res.status(200).json(posts);
        
    } catch (error) {
        res.status(500).json({msg: error.message})
    }
})

module.exports = router;
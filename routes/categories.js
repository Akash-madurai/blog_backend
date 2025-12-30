const express = require('express');
const router = express.Router();
const Category = require('../models/Category');


router.get('/', async(req,res) => {
    try {
        const categories = await Category.find();
        res.json(categories)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
});

//single category
router.get('/:id',async (req,res) => {
    try {
        const singleCategory = await Category.findById(req.params.id);
        if(!singleCategory){
           return res.status(404).json({msg:"Category not found"})
        }
        res.json(singleCategory);
    } catch (error) {
        res.status(500).json({msg:error.message})
    }
});

router.post('/', async (req,res) => {
    const category = new Category({
            name: req.body.name,
            slug: req.body.slug,
            description: req.body.description
        });
    try {
        const newCategory = await category.save();
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(500).json({msg:error.message})
    }
});


router.put('/:id', async(req,res) => {
    try {
        const category = await Category.findById(req.params.id)
        if(!category){
           return res.status(404).json({msg: 'Category not found'})
        }

        category.name = req.body.name || category.name;
        category.slug = req.body.slug || category.slug;
        category.description = req.body.description || category.description;
        category.updatedAt = Date.now();

        const updateCategory = await category.save();
        res.json(updateCategory)
    } catch (error) {
        res.status(500).json({msg: error.message})
    }
});

router.delete('/:id', async(req,res) => {
    try {
        const deleted = await Category.findById(req.params.id);
        if(!deleted){
           return res.status(404).json({msg:'Category not found'})
        }
        await Category.findByIdAndDelete(deleted._id);
        res.json({message: 'Category Deleted'})
    } catch (error) {
        res.status(500).json({msg: error.message})
    }
});

module.exports = router;

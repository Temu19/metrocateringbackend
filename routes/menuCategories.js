const express = require('express');
const router = express.Router();
const MenuCategory = require('../models/MenuCategory');
const auth = require('../middleware/auth');

// Get all menu categories
router.get('/', async (req, res) => {
  try {
    const menuCategories = await MenuCategory.find().sort({ createdAt: -1 });
    res.json(menuCategories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single menu category
router.get('/:id', async (req, res) => {
  try {
    const menuCategory = await MenuCategory.findById(req.params.id);
    if (!menuCategory) {
      return res.status(404).json({ message: 'Menu category not found' });
    }
    res.json(menuCategory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new menu category (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, subtitle, image, items } = req.body;
    
    const menuCategory = new MenuCategory({
      title,
      subtitle,
      image,
      items
    });
    
    const savedMenuCategory = await menuCategory.save();
    res.status(201).json(savedMenuCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update menu category (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, subtitle, image, items } = req.body;
    
    const menuCategory = await MenuCategory.findByIdAndUpdate(
      req.params.id,
      { title, subtitle, image, items },
      { new: true, runValidators: true }
    );
    
    if (!menuCategory) {
      return res.status(404).json({ message: 'Menu category not found' });
    }
    
    res.json(menuCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete menu category (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const menuCategory = await MenuCategory.findByIdAndDelete(req.params.id);
    
    if (!menuCategory) {
      return res.status(404).json({ message: 'Menu category not found' });
    }
    
    res.json({ message: 'Menu category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

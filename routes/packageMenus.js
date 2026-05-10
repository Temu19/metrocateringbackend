const express = require('express');
const router = express.Router();
const PackageMenu = require('../models/PackageMenu');
const auth = require('../middleware/auth');

// Get all package menus
router.get('/', async (req, res) => {
  try {
    const packageMenus = await PackageMenu.find().sort({ createdAt: -1 });
    res.json(packageMenus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single package menu
router.get('/:id', async (req, res) => {
  try {
    const packageMenu = await PackageMenu.findById(req.params.id);
    if (!packageMenu) {
      return res.status(404).json({ message: 'Package menu not found' });
    }
    res.json(packageMenu);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new package menu (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, price, includes } = req.body;
    
    const packageMenu = new PackageMenu({
      title,
      price,
      includes
    });
    
    const savedPackageMenu = await packageMenu.save();
    res.status(201).json(savedPackageMenu);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update package menu (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, price, includes } = req.body;
    
    const packageMenu = await PackageMenu.findByIdAndUpdate(
      req.params.id,
      { title, price, includes },
      { new: true, runValidators: true }
    );
    
    if (!packageMenu) {
      return res.status(404).json({ message: 'Package menu not found' });
    }
    
    res.json(packageMenu);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete package menu (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const packageMenu = await PackageMenu.findByIdAndDelete(req.params.id);
    
    if (!packageMenu) {
      return res.status(404).json({ message: 'Package menu not found' });
    }
    
    res.json({ message: 'Package menu deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/user.model');
const Role = require('../models/role.model');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { role, ...rest } = req.body;

    if (!mongoose.Types.ObjectId.isValid(role)) {
      return res.status(400).json({ message: 'Invalid role id' });
    }

    const roleExists = await Role.findById(role);
    if (!roleExists) return res.status(404).json({ message: 'Role not found' });

    const user = await User.create({ ...rest, role });
    const populatedUser = await User.findById(user._id).populate('role');
    return res.status(201).json(populatedUser);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const users = await User.find().populate('role').sort({ creationAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('role');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: 'Invalid user id' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const payload = { ...req.body, updatedAt: new Date() };

    if (payload.role) {
      if (!mongoose.Types.ObjectId.isValid(payload.role)) {
        return res.status(400).json({ message: 'Invalid role id' });
      }
      const roleExists = await Role.findById(payload.role);
      if (!roleExists) return res.status(404).json({ message: 'Role not found' });
    }

    const updated = await User.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    }).populate('role');

    if (!updated) return res.status(404).json({ message: 'User not found' });
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    return res.json({ message: 'User deleted successfully' });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid user id' });
  }
});

module.exports = router;

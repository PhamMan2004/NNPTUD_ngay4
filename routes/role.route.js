const express = require('express');
const mongoose = require('mongoose');
const Role = require('../models/role.model');
const User = require('../models/user.model');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const role = await Role.create(req.body);
    return res.status(201).json(role);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const roles = await Role.find().sort({ creationAt: -1 });
    return res.json(roles);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ message: 'Role not found' });
    return res.json(role);
  } catch (error) {
    return res.status(400).json({ message: 'Invalid role id' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await Role.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: 'Role not found' });
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ message: 'Role not found' });

    const usersInRole = await User.countDocuments({ role: role._id });
    if (usersInRole > 0) {
      return res.status(400).json({
        message: 'Cannot delete role because there are users belonging to this role'
      });
    }

    await Role.findByIdAndDelete(req.params.id);
    return res.json({ message: 'Role deleted successfully' });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid role id' });
  }
});

router.get('/:id/users', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid role id' });
    }

    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ message: 'Role not found' });

    const users = await User.find({ role: req.params.id }).populate('role');

    return res.json({
      role,
      totalUsers: users.length,
      users
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;

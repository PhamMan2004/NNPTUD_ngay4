const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    roleCode: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    creationAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  {
    collection: 'roles',
    versionKey: false
  }
);

roleSchema.pre('save', function () {
  this.updatedAt = new Date();
});

module.exports = mongoose.model('Role', roleSchema);

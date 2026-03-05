const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    avatarUrl: { type: String, default: '' },
    status: { type: Boolean, default: true },
    loginCount: { type: Number, default: 0 },
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
    creationAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  {
    collection: 'users',
    versionKey: false
  }
);

userSchema.pre('save', function () {
  this.updatedAt = new Date();
});

module.exports = mongoose.model('User', userSchema);

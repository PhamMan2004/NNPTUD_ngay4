const mongoose = require('mongoose');
const Role = require('./models/role.model');
const User = require('./models/user.model');
const { dataRole, dataUser } = require('./data2');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab_04';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected MongoDB for seeding');

    await Role.deleteMany({});
    await User.deleteMany({});

    const roleMap = {};

    for (const r of dataRole) {
      const created = await Role.create({
        roleCode: r.id,
        name: r.name,
        description: r.description,
        creationAt: new Date(r.creationAt),
        updatedAt: new Date(r.updatedAt)
      });
      roleMap[r.id] = created._id;
    }

    const usersPayload = dataUser.map((u) => ({
      username: u.username,
      password: u.password,
      email: u.email,
      fullName: u.fullName,
      avatarUrl: u.avatarUrl,
      status: u.status,
      loginCount: u.loginCount,
      role: roleMap[u.role.id],
      creationAt: new Date(u.creationAt),
      updatedAt: new Date(u.updatedAt)
    }));

    await User.insertMany(usersPayload);

    console.log('Seed successful');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
}

seed();

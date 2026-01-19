const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Create student (admin)
const createStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already used' });

    const hashed = await bcrypt.hash(password, 10);
    const student = new User({
      name, email, password: hashed, role: 'student',
      profilePic: req.file ? `/uploads/${req.file.filename}` : null
    });
    await student.save();
    res.json({ message: 'Student created', student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getStudents = async (req, res) => {
  try {
    const q = req.query.q || '';
    const filter = q ? { name: { $regex: q, $options: 'i' } } : {};
    const students = await User.find({ role: 'student', ...filter }).select('-password');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');
    if (!student) return res.status(404).json({ message: 'Not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const updates = { name: req.body.name, email: req.body.email };
    if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);
    if (req.file) updates.profilePic = `/uploads/${req.file.filename}`;
    const student = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    if (!student) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Updated', student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student updates own profile
const updateMyProfile = async (req, res) => {
  try {
    const id = req.user._id;
    const updates = { name: req.body.name, email: req.body.email };
    if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);
    if (req.file) updates.profilePic = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(id, updates, { new: true }).select('-password');
    res.json({ message: 'Profile updated', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createStudent, getStudents, getStudent, updateStudent, deleteStudent, updateMyProfile };

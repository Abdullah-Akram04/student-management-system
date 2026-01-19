const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect DB
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => console.log('Mongo connected'))
  .catch(err => console.error('Mongo error', err));

// routes
const upload = require('./middlewares/uploadMiddleware');
const { registerAdmin, login } = require('./controllers/authController');
const {
  createStudent, getStudents, getStudent, updateStudent, deleteStudent, updateMyProfile
} = require('./controllers/studentController');

const { authMiddleware, requireRole } = require('./middlewares/authMiddleware');

// Auth
app.post('/api/auth/register-admin', upload.single('profilePic'), registerAdmin);
app.post('/api/auth/login', login);

// Student management (admin)
app.post('/api/students', authMiddleware, requireRole('admin'), upload.single('profilePic'), createStudent);
app.get('/api/students', authMiddleware, requireRole('admin'), getStudents);
app.get('/api/students/:id', authMiddleware, requireRole('admin'), getStudent);
app.put('/api/students/:id', authMiddleware, requireRole('admin'), upload.single('profilePic'), updateStudent);
app.delete('/api/students/:id', authMiddleware, requireRole('admin'), deleteStudent);

// Student own profile
app.put('/api/me', authMiddleware, upload.single('profilePic'), updateMyProfile);
app.get('/api/me', authMiddleware, (req, res) => res.json(req.user));

// quick health
app.get('/', (req, res) => res.send('API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

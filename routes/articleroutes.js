const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  deleteArticle
} = require('../controllers/articlecontroller');

const router = express.Router();
const uploadDir = path.join(__dirname, '..', 'upload', 'articles');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Solo se permiten archivos jpg, png o gif'));
  }
  return cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter
});

const uploadImageMiddleware = (req, res, next) => {
  upload.single('imagen')(req, res, (error) => {
    if (!error) return next();
    if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'La imagen no debe superar 2MB' });
    }
    return res.status(400).json({ success: false, message: error.message });
  });
};

router.post('/', uploadImageMiddleware, createArticle);
router.get('/', getAllArticles);
router.get('/:id', getArticleById);
router.put('/:id', updateArticle);
router.patch('/:id', updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;

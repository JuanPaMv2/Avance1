const mongoose = require('mongoose');
const Article = require('../models/article');

const VALID_CATEGORIES = ['tecnología', 'ropa', 'otros'];

const buildImageUrl = (req, imagePath) => {
  if (!imagePath) return null;
  const filename = String(imagePath).replace(/^upload[\\/]/, '');
  return `${req.protocol}://${req.get('host')}/upload/${filename}`;
};

const serializeArticle = (req, articleDoc) => {
  const article = articleDoc.toObject ? articleDoc.toObject() : articleDoc;
  return {
    ...article,
    imagenUrl: buildImageUrl(req, article.imagen)
  };
};

const createArticle = async (req, res) => {
  try {
    const { titulo, descripcion, precio, categoria } = req.body || {};

    if (!titulo || String(titulo).trim() === '') {
      return res.status(400).json({ success: false, message: 'El titulo es requerido' });
    }

    if (precio === undefined || precio === null || Number(precio) <= 0) {
      return res.status(400).json({ success: false, message: 'El precio debe ser mayor a 0' });
    }

    if (!VALID_CATEGORIES.includes(categoria)) {
      return res.status(400).json({ success: false, message: 'Categoria invalida' });
    }

    const articleData = {
      titulo: String(titulo).trim(),
      descripcion,
      precio: Number(precio),
      categoria
    };

    if (req.file) {
      articleData.imagen = req.file.path || req.file.filename;
    }

    const article = await Article.create(articleData);

    return res.status(201).json({ success: true, data: serializeArticle(req, article) });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: articles.map((article) => serializeArticle(req, article)) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    const article = await Article.findById(id);

    if (!article) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    return res.status(200).json({ success: true, data: serializeArticle(req, article) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;
    const { descripcion, precio } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    if (precio !== undefined && Number(precio) <= 0) {
      return res.status(400).json({ success: false, message: 'El precio debe ser mayor a 0' });
    }

    const updateData = {};
    if (descripcion !== undefined) updateData.descripcion = descripcion;
    if (precio !== undefined) updateData.precio = Number(precio);

    const updatedArticle = await Article.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!updatedArticle) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    return res.status(200).json({ success: true, data: serializeArticle(req, updatedArticle) });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    const deletedArticle = await Article.findByIdAndDelete(id);

    if (!deletedArticle) {
      return res.status(404).json({ success: false, message: 'Articulo no encontrado' });
    }

    return res.status(200).json({ success: true, message: 'Artículo eliminado' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  deleteArticle
};


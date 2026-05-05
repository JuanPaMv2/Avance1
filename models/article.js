const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El titulo es obligatorio'],
      trim: true,
      maxlength: [100, 'El titulo no puede tener mas de 100 caracteres'],
      validate: {
        validator: (value) => value.trim().length > 0,
        message: 'El titulo no puede estar vacio'
      }

    },
    descripcion: {
      type: String,
      maxlength: [500, 'La descripcion no puede tener mas de 500 caracteres']
    },

    precio: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0.01, 'El precio debe ser mayor a 0']
    },

    categoria: {
      type: String,
      required: [true, 'La categoria es obligatoria'],
      enum: ['tecnología', 'ropa', 'otros']
    },

    imagen: {
      type: String
    }

  },

  { timestamps: true }
);

const Article = mongoose.model('Article', articleSchema);
module.exports = Article;

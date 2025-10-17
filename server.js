// Importa dependencias
import express from "express";
import cors from "cors";
import db from "./models/index.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

// Inicializa la app
const app = express();

// Configura CORS (permite acceso desde cualquier origen)
app.use(cors({ origin: "*" }));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Ruta visual principal para Render
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Servidor Node.js en Render</title>
        <style>
          body { 
            font-family: Arial, sans-serif;
            background: #f0f2f5;
            color: #333;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
          }
          h1 { color: #007bff; }
          p { font-size: 18px; }
          code { background: #eaeaea; padding: 4px 8px; border-radius: 4px; }
        </style>
      </head>
      <body>
        <h1>🚀 Servidor Node.js activo en Render</h1>
        <p>Todo está funcionando correctamente 🎉</p>
        <p>Puedes probar tus endpoints en <code>/api/auth</code> o <code>/api/test</code></p>
      </body>
    </html>
  `);
});

// Rutas API
app.use("/api/auth", authRoutes);
app.use("/api/test", userRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

// Sincroniza la base de datos y levanta el servidor
db.sequelize.sync({ force: false }).then(() => {
  console.log("✅ Base de datos sincronizada correctamente");

  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
  });
});

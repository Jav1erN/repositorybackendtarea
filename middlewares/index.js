// =============================
// Importaciones principales
// =============================

// ORM Sequelize
import Sequelize from "sequelize";

// Configuración de la base de datos
import dbConfig from "../config/db.config.js";

// Modelos
import userModel from "./user.model.js";
import roleModel from "./role.model.js";

// Middlewares
import * as authJwt from "../middlewares/authJwt.js";
import * as verifySignUp from "../middlewares/verifySignUp.js";

// =============================
// Inicialización de Sequelize
// =============================
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,        // Dirección del servidor de la base de datos
  dialect: dbConfig.dialect,  // Tipo de base de datos (ej: 'mysql', 'postgres')
  pool: dbConfig.pool,        // Configuración del pool de conexiones
  port: dbConfig.PORT,        // Puerto de conexión
});

// =============================
// Definición del objeto db
// =============================
const db = {};

// Asignamos Sequelize y la instancia sequelize
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Inicializamos modelos
db.user = userModel(sequelize, Sequelize);
db.role = roleModel(sequelize, Sequelize);

// Middlewares dentro del objeto db
db.authJwt = authJwt;
db.verifySignUp = verifySignUp;

// =============================
// Relaciones entre modelos
// =============================

// Relación: Role ↔ User (muchos a muchos)
db.role.belongsToMany(db.user, {
  through: "user_roles",   // Tabla intermedia
  foreignKey: "roleId",    // Clave foránea de roles
  otherKey: "userId",      // Clave foránea de usuarios
});

db.user.belongsToMany(db.role, {
  through: "user_roles",   // Tabla intermedia
  foreignKey: "userId",    // Clave foránea de usuarios
  otherKey: "roleId",      // Clave foránea de roles
  as: "roles",             // Alias para acceder a roles desde un usuario
});

// =============================
// Constantes de roles
// =============================
db.ROLES = ["user", "admin", "moderator"];

// =============================
// Exportación
// =============================
export default db;

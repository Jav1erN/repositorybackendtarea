// Importamos el módulo 'jsonwebtoken' para trabajar con JWT
import jwt from "jsonwebtoken";

// Importamos los modelos y constantes definidos en la aplicación
import db from "../models/index.js";

// Importamos la configuración de autenticación (clave secreta)
import authConfig from "../config/auth.config.js";

// Extraemos los modelos 'User' y 'Role' del objeto 'db'
const { user: User, role: Role } = db;

/**
 * Middleware para verificar la validez del token JWT en las solicitudes
 * entrantes.
 */
export const verifyToken = async (req, res, next) => {
  // Obtenemos el token del encabezado 'x-access-token' o
  // 'authorization'
  const token = req.headers["x-access-token"] || req.headers["authorization"];

  // Si no se proporciona un token, respondemos con un error 403
  // (Prohibido)
  if (!token) {
    return res.status(403).json({ message: "¡No se proporcionó un token!" });
  }

  try {
    // Verificamos y decodificamos el token, eliminando el prefijo
    // 'Bearer ' si existe
    const decoded = jwt.verify(token.replace("Bearer ", ""), authConfig.secret);

    // Almacenamos el ID del usuario decodificado en la solicitud
    // para su uso posterior
    req.userId = decoded.id;

    // Buscamos al usuario en la base de datos utilizando el ID
    const user = await User.findByPk(req.userId);

    // Si no se encuentra el usuario, respondemos con un error 401
    // (No autorizado)
    if (!user) {
      return res.status(401).json({ message: "¡No autorizado!" });
    }

    // Si todo es correcto, pasamos al siguiente middleware
    next();
  } catch (error) {
    // Si ocurre un error al verificar el token, respondemos con un
    // error 401
    return res.status(401).json({ message: "¡No autorizado!" });
  }
};

/**
 * Middleware para verificar si el usuario tiene el rol de 'admin'.
 */
export const isAdmin = async (req, res, next) => {
  try {
    // Buscamos al usuario en la base de datos utilizando el ID
    // almacenado en la solicitud
    const user = await User.findByPk(req.userId);
    
    // Obtenemos los roles asociados al usuario
    const roles = await user.getRoles();

    // Iteramos sobre los roles del usuario
    for (const role of roles) {
      // Si el usuario tiene el rol de 'admin', pasamos al siguiente
      // middleware
      if (role.name === "admin") {
        next();
        return;
      }
    }

    // Si el usuario no tiene el rol de 'admin', respondemos con un
    // error 403
    return res.status(403).json({ message: "¡Requiere rol de Administrador!" });
  } catch (error) {
    // En caso de error, respondemos con un error del servidor
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Middleware para verificar si el usuario tiene el rol de 'moderator'.
 */
export const isModerator = async (req, res, next) => {
  try {
    // Buscamos al usuario en la base de datos utilizando el ID
    // almacenado en la solicitud
    const user = await User.findByPk(req.userId);

    // Obtenemos los roles asociados al usuario
    const roles = await user.getRoles();

    // Iteramos sobre los roles del usuario
    for (const role of roles) {
      // Si el usuario tiene el rol de 'moderator', pasamos al
      // siguiente middleware
      if (role.name === "moderator") {
        next();
        return;
      }
    }

    // Si el usuario no tiene el rol de 'moderator', respondemos con
    // un error 403
    return res.status(403).json({ message: "¡Requiere rol de Moderador!" });
  } catch (error) {
    // En caso de error, respondemos con un error del servidor
    return res.status(500).json({ message: error.message });
  }
};
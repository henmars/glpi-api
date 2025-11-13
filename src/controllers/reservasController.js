// src/controllers/reservasController.js
import { pool } from "../config/db.js";

/**
 * 🔹 Obtener todas las reservas
 */
export const getReservas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT 
        r.id,
        r.reservationitems_id,
        r.begin,
        r.end,
        r.users_id,
        u.name AS usuario,
        u.firstname AS nombre,
        u.realname AS apellido,
        r.comment,
        r.\`group\`
      FROM glpi_reservations r
      LEFT JOIN glpi_users u ON r.users_id = u.id
      ORDER BY r.begin DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("❌ Error al obtener reservas:", error);
    res.status(500).json({ error: "Error interno al obtener las reservas" });
  }
};

/**
 * 🔹 Obtener una reserva por ID
 */
export const getReservaById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT 
        r.id,
        r.reservationitems_id,
        r.begin,
        r.end,
        r.users_id,
        u.name AS usuario,
        u.firstname AS nombre,
        u.realname AS apellido,
        r.comment,
        r.\`group\`
      FROM glpi_reservations r
      LEFT JOIN glpi_users u ON r.users_id = u.id
      WHERE r.id = ?`,
      [req.params.id]
    );

    if (rows.length === 0)
      return res.status(404).json({ message: "Reserva no encontrada" });

    res.json(rows[0]);
  } catch (error) {
    console.error("❌ Error al obtener reserva:", error);
    res.status(500).json({ error: "Error interno al obtener la reserva" });
  }
};

/**
 * 🔹 Crear una nueva reserva
 */
export const createReserva = async (req, res) => {
  try {
    const { reservationitems_id, begin, end, comment, group } = req.body;

    // ID del usuario autenticado (del token JWT)
    const users_id = req.user.id;

    const [result] = await pool.query(
      `INSERT INTO glpi_reservations 
        (reservationitems_id, begin, end, users_id, comment, \`group\`) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [reservationitems_id, begin, end, users_id, comment, group]
    );

    res.status(201).json({
      id: result.insertId,
      message: "Reserva creada correctamente",
    });
  } catch (error) {
    console.error("❌ Error al crear reserva:", error);
    res.status(500).json({ error: "Error interno al crear la reserva" });
  }
};

/**
 * 🔹 Actualizar una reserva existente
 */
export const updateReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const { begin, end, comment, group } = req.body;

    const [result] = await pool.query(
      `UPDATE glpi_reservations 
       SET begin=?, end=?, comment=?, \`group\`=? 
       WHERE id=?`,
      [begin, end, comment, group, id]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Reserva no encontrada" });

    res.json({ message: "Reserva actualizada correctamente" });
  } catch (error) {
    console.error("❌ Error al actualizar reserva:", error);
    res.status(500).json({ error: "Error interno al actualizar la reserva" });
  }
};

/**
 * 🔹 Eliminar una reserva
 */
export const deleteReserva = async (req, res) => {
  try {
    const [result] = await pool.query(
      "DELETE FROM glpi_reservations WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Reserva no encontrada" });

    res.json({ message: "Reserva eliminada correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar reserva:", error);
    res.status(500).json({ error: "Error interno al eliminar la reserva" });
  }
};

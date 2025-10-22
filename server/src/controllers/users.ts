import type { Request, Response } from "express";
import bcrypt from 'bcrypt';
import { User } from "../models/users.js";
import { Op } from "sequelize";
import jwt from "jsonwebtoken";

export const register = async (req: Request, res: Response) => {
  const { name, lastname, password, email, credential } = req.body;

  if (!name || !lastname || !password || !email || !credential) {
    return res.status(400).json({ error: "Faltan campos requeridos" });
  }

  try {
    // Verificar si ya existe usuario por email o credential
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ email }, { credential }] }} );

    if (existingUser) {
      return res.status(400).json({
        msg: `Usuario ya existe con alguno de estos datos.`
      });
    }

    const passwordHash = await bcrypt.hash(password, 8);

    await User.create({
      name,
      lastname,
      email,
      password: passwordHash,
      credential,
      status: 1,
    });

    return res.status(201).json({
      msg: `Usuario ${name} ${lastname} creado con éxito.`,
    });
  } catch (error: any) {
    return res.status(500).json({
      msg: `Existe un error al crear el usuario ${name} ${lastname}.`,
      error: error?.message ?? 'Error desconocido'
    });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Faltan campos requeridos" });
  }

  try {
    const user: any = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({
        msg: `Usuario no existe con el email ${email}.`
      });
    }

    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      return res.status(400).json({
        msg: `Contraseña incorrecta.`
      });
    }

    const token = jwt.sign(
      { email },
      process.env.SECRET_KEY || '3541d0751a846aa4bcca936ada540916', {
        expiresIn: '12h'
      }
    );

    
    return res.status(200).json({
      msg: `Login exitoso.`,
      token
    });

  } catch (error: any) {
    const errMsg = error?.message ?? 'Error desconocido';
    return res.status(500).json({
      msg: `Error al iniciar sesión.`,
      error: errMsg
    });
  }
};
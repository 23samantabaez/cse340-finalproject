import bcrypt from "bcrypt";

import {
  createUser,
  findUserByEmail
} from "../models/userModel.js";

export function showRegister(req, res) {
  res.render("auth/register", {
    title: "Create Account",
    message: null
  });
}

export function showLogin(req, res) {
  const message = req.query.registered
    ? "Your account was created. Please log in."
    : null;

  res.render("auth/login", {
    title: "Log In",
    message
  });
}

export async function register(req, res, next) {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).render("auth/register", {
        title: "Create Account",
        message: "Please complete every field."
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).render("auth/register", {
        title: "Create Account",
        message: "The passwords do not match."
      });
    }

    if (password.length < 8) {
      return res.status(400).render("auth/register", {
        title: "Create Account",
        message: "Your password must be at least 8 characters."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await findUserByEmail(cleanEmail);

    if (existingUser) {
      return res.status(409).render("auth/register", {
        title: "Create Account",
        message: "An account with that email already exists."
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: cleanEmail,
      passwordHash
    });

    res.redirect("/auth/login?registered=true");
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render("auth/login", {
        title: "Log In",
        message: "Please enter your email and password."
      });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());

    if (!user) {
      return res.status(401).render("auth/login", {
        title: "Log In",
        message: "Invalid email or password."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).render("auth/login", {
        title: "Log In",
        message: "Invalid email or password."
      });
    }

    req.session.user = {
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      role: user.role
    };

    req.session.save((error) => {
      if (error) {
        return next(error);
      }

      res.redirect("/");
    });
  } catch (error) {
    next(error);
  }
}

export function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("connect.sid");
    res.redirect("/");
  });
}
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ------------------ Signup ------------------
exports.signup = async (req, res) => {
  try {
    const { name, email, password, role, invitedBy } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "distributor", // default role
      invitedBy: invitedBy || null,
    });

    res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------ Login ------------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------ Invite User ------------------
exports.inviteUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const inviterId = req.user.id; // we’ll get this from middleware after login

    const inviter = await User.findByPk(inviterId);
    if (!inviter) return res.status(404).json({ message: "Inviter not found" });

    // Rules
    if (inviter.role !== "admin") {
      return res.status(403).json({ message: "Only admins can invite wholesalers" });
    }

    // if (role === "distributor" && (inviter.role !== "wholesaler")) {
    //   return res.status(403).json({ message: "Only wholesalers can invite distributors" });
    // }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      invitedBy: inviter.id,
    });

    res.json({ message: "User invited successfully", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

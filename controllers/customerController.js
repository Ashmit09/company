const Customers = require("../models/customers");
const Location = require("../models/location");

exports.createCustomer = async (req, res) => {
  try {
    const { Fname, Lname, Email, Phone, addressId } = req.body;
    const userId = req.user.id; // from token (authMiddleware)

    // Check for required fields
    if (!Fname || !Phone || !addressId) {
      return res.status(400).json({ message: "Fname, Phone, and addressId are required" });
    }

    // Check if location exists
    const location = await Location.findByPk(addressId);
    if (!location) {
      return res.status(404).json({ message: "Address (Location) not found" });
    }

    // Check for duplicate phone or email
    const existing = await Customers.findOne({ where: { Phone } });
    if (existing) {
      return res.status(400).json({ message: "Customer with this phone already exists" });
    }

    // Create customer
    const newCustomer = await Customers.create({
      Fname,
      Lname,
      Email,
      Phone,
      addressId,
      createdBy: userId,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "Customer created successfully", customer: newCustomer });
  } catch (err) {
    console.error("Error creating customer:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customers.findAll({
      include: [{ model: Location, as: "location" }],
    });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customers.findByPk(req.params.id, {
      include: [{ model: Location, as: "location" }],
    });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

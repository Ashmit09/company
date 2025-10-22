const Brands = require("../models/brand");
const Users = require("../models/user");

// ------------------ Create Brand ------------------
exports.createBrand = async (req, res) => {
  try {
    const { brand } = req.body;
    const createdBy = req.user.id; // from auth middleware

    // Check if brand already exists
    const existingBrand = await Brands.findOne({ where: { brand } });
    if (existingBrand) {
      return res.status(400).json({ message: "Brand already exists" });
    }

    const newBrand = await Brands.create({
      brand,
      createdBy : req.user.id,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "Brand created successfully", brand: newBrand });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------ Get All Brands ------------------
exports.getAllBrands = async (req, res) => {
  try {
    const brands = await Brands.findAll({ include: [{ model: Users, as: "creator", attributes: ["name", "email"] }] });
    res.status(200).json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------ Update Brand ------------------
exports.updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { brand } = req.body;
    const modifiedBy = req.user.id;

    const brandData = await Brands.findByPk(id);
    if (!brandData) return res.status(404).json({ message: "Brand not found" });

    brandData.brand = brand || brandData.brand;
    brandData.modifiedBy = modifiedBy;
    brandData.modifiedAt = new Date();

    await brandData.save();

    res.json({ message: "Brand updated successfully", brand: brandData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------ Delete Brand ------------------
exports.deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brands.findByPk(id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    await brand.destroy();
    res.json({ message: "Brand deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

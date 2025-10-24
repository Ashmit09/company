const { City } = require("../models");

// ➕ Create a new city
exports.createCity = async (req, res) => {
  try {
    const { cityName } = req.body;
    const userId = req.user.id;

    if (!cityName) {
      return res.status(400).json({ message: "City name is required" });
    }

    const existing = await City.findOne({ where: { cityName } });
    if (existing) {
      return res.status(400).json({ message: "City already exists" });
    }

    const city = await City.create({
      cityName,
      createdBy: userId,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "City created successfully", city });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📜 Get all cities
exports.getCities = async (req, res) => {
  try {
    const cities = await City.findAll();
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ Update city
exports.updateCity = async (req, res) => {
  try {
    const { id } = req.params;
    const { cityName } = req.body;
    const userId = req.user.id;

    const city = await City.findByPk(id);
    if (!city) {
      return res.status(404).json({ message: "City not found" });
    }

    city.cityName = cityName || city.cityName;
    city.modifiedBy = userId;
    city.modifiedAt = new Date();

    await city.save();

    res.json({ message: "City updated successfully", city });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ Delete city
exports.deleteCity = async (req, res) => {
  try {
    const { id } = req.params;
    const city = await City.findByPk(id);

    if (!city) {
      return res.status(404).json({ message: "City not found" });
    }

    await city.destroy();
    res.json({ message: "City deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Location = require("../models/location");
const City = require("../models/city");

exports.createLocation = async (req, res) => {
  try {
    const { address, city } = req.body; // change cityId -> city
    const userId = req.user.id; // from authMiddleware

    if (!address || !city) {
      return res.status(400).json({ message: "Address and city are required" });
    }

    // city = cityId actually
    const cityRecord = await City.findByPk(city);
    if (!cityRecord) {
      return res.status(404).json({ message: "City not found" });
    }

    const newLocation = await Location.create({
      address,
      city, // same field name as in model
      createdBy: userId,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "Location created successfully", location: newLocation });
  } catch (err) {
    console.error("Error creating location:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getAllLocations = async (req, res) => {
  try {
    const locations = await Location.findAll({
      include: [{ model: City, attributes: ["id", "city"] }],
    });
    res.status(200).json(locations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLocationById = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id, {
      include: [{ model: City, attributes: ["id", "city"] }],
    });
    if (!location) return res.status(404).json({ message: "Location not found" });
    res.status(200).json(location);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

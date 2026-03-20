const Slot = require("../models/Slot");

const generateSlots = async (aisles, racks, shelves) => {
  let slots = [];

  for (let a = 1; a <= aisles; a++) {
    for (let r = 1; r <= racks; r++) {
      for (let s = 1; s <= shelves; s++) {
        slots.push({
          aisle: a,
          rack: r,
          shelf: s,
        });
      }
    }
  }

  await Slot.bulkCreate(slots);
};

module.exports = generateSlots;
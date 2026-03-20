const Slot = require("../models/Slot");
const Allocation = require("../models/Allocation");

const allocateProduct = async (productId) => {
  const freeSlot = await Slot.findOne({
    where: { isOccupied: false },
    order: [["aisle", "ASC"], ["rack", "ASC"], ["shelf", "ASC"]],
  });

  if (!freeSlot) {
    throw new Error("No free slots available");
  }

  freeSlot.isOccupied = true;
  await freeSlot.save();

  const allocation = await Allocation.create({
    productId,
    slotId: freeSlot.id,
  });

  return allocation;
};

module.exports = allocateProduct;
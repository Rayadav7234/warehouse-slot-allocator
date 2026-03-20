const Allocation = require("../models/Allocation");
const Slot = require("../models/Slot");

const deallocateProduct = async (productId) => {
  const allocation = await Allocation.findOne({ where: { productId } });

  if (!allocation) throw new Error("Not allocated");

  const slot = await Slot.findByPk(allocation.slotId);
  slot.isOccupied = false;
  await slot.save();

  await allocation.destroy();
};

module.exports = deallocateProduct;
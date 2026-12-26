// Checks a request body and returns { errors, data }.
// data holds only the known fields, so clients can't set things like id.
// With partial: true (updates), name and price are not required.
function validateProduct(body, { partial = false } = {}) {
  const { name, description, price, quantity } = body || {};
  const errors = [];
  const data = {};

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      errors.push("name must be a non-empty string");
    } else {
      data.name = name.trim();
    }
  } else if (!partial) {
    errors.push("name is required");
  }

  if (price !== undefined) {
    if (typeof price !== "number" || price < 0) {
      errors.push("price must be a number that is 0 or more");
    } else {
      data.price = price;
    }
  } else if (!partial) {
    errors.push("price is required");
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      errors.push("description must be a string");
    } else {
      data.description = description;
    }
  }

  if (quantity !== undefined) {
    if (!Number.isInteger(quantity) || quantity < 0) {
      errors.push("quantity must be a whole number that is 0 or more");
    } else {
      data.quantity = quantity;
    }
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push("send at least one of: name, description, price, quantity");
  }

  return { errors, data };
}

module.exports = validateProduct;

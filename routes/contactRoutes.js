const express = require("express");
const validateToken = require("../middleware/validateTokenHandler");
const router = express.Router();
const {
  getContacts,
  getContact,
  createContact,
  deleteContact,
  updateContact,
} = require("../controllers/contactController");

router.use(validateToken);

//get or post
router.route("/").get(getContacts).post(createContact);
//get individual contact or edit or delete
router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);

module.exports = router;

const express = require("express");
const router = express.Router();
const {getContacts,createContact,getContact,updateContact,deleteContact} = require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");


router.use(validateToken);

router.route("/").get(getContacts).post(createContact);


// get individual contact 
//AS ALL HAVE COMMON ROUTE LETS COMBINE IT BY . ~~~
router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);


//to export
module.exports = router;



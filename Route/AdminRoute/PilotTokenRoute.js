const express = require("express");
const { saveToken } = require("../../Controller/AdminPages/PilotTokenController");
const router = express.Router();


router.route("/save-token")
.post(saveToken)



module.exports = router;
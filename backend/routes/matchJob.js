const express = require("express");
const { matchJob } = require("../controllers/matchController");

const router = express.Router();

router.post("/", matchJob);

module.exports = router;

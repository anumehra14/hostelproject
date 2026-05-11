const router = require("express").Router();
const verify = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/studentController");

router.post("/apply", verify, authorize("STUDENT"), ctrl.applyNightOut);
router.get("/status", verify, authorize("STUDENT"), ctrl.getStatus);

module.exports = router;
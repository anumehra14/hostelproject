const router = require("express").Router();
const verify = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/employeeController");

router.get("/requests", verify, authorize("EMPLOYEE"), ctrl.getRequests);
router.post("/update", verify, authorize("EMPLOYEE"), ctrl.updateRequest);

module.exports = router;

const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
  adminDeleteComplaint,
  getComplaintDeletionLogs,
} = require("../controllers/complaintController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

router.post(
  "/",
  protect,
  authorizeRoles("student"),
  createComplaint
);

router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  getMyComplaints
);

router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllComplaints
);

router.get(
  "/admin/deletion-logs",
  protect,
  authorizeRoles("admin"),
  getComplaintDeletionLogs
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateComplaintStatus
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("student"),
  deleteComplaint
);

router.delete(
  "/admin/:id",
  protect,
  authorizeRoles("admin"),
  adminDeleteComplaint
);


module.exports = router;

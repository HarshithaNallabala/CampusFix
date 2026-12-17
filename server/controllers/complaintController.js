
const Complaint = require("../models/Complaint");
const ComplaintDeletionLog = require("../models/ComplaintDeletionLog");

// Create a new complaint
const createComplaint = async (req, res) => {
  try {
    const { title, description, category, location } = req.body;

    // Validate required fields
    if (!title || !description || !category || !location) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    // Create complaint
    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      reportedBy: req.user.id,
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to submit complaint",
      error: error.message,
    });
  }
};


// Get complaints submitted by the logged-in student
const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      reportedBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaints",
      error: error.message,
    });
  }
};


const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all complaints",
      error: error.message,
    });
  }
};


const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Resolved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid complaint status",
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      message: "Complaint status updated successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update complaint status",
      error: error.message,
    });
  }
};


const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    // Check whether the complaint belongs to the logged-in student
    if (complaint.reportedBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own complaints",
      });
    }

    // Only Pending complaints can be deleted
    if (complaint.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending complaints can be deleted",
      });
    }

    await complaint.deleteOne();

    res.status(200).json({
      message: "Complaint deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete complaint",
      error: error.message,
    });
  }
};


// Admin deletes any complaint

const adminDeleteComplaint = async (req, res) => {
  try {
    const { reason } = req.body;

    // Validate deletion reason
    if (!reason || !reason.trim()) {
      return res.status(400).json({
        message: "Please provide a reason for deleting this complaint",
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    // Save deletion details before deleting the complaint
    await ComplaintDeletionLog.create({
      complaintId: complaint._id,
      complaintTitle: complaint.title,
      deletedBy: req.user.id,
      reason: reason.trim(),
    });

    // Permanently delete the complaint
    await complaint.deleteOne();

    res.status(200).json({
      message: "Complaint deleted successfully and audit log recorded",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete complaint",
      error: error.message,
    });
  }
};


const getComplaintDeletionLogs = async (req, res) => {
  try {
    const logs = await ComplaintDeletionLog.find()
      .populate("deletedBy", "name email")
      .sort({ deletedAt: -1 });

    res.status(200).json({
      count: logs.length,
      logs,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch deletion history",
      error: error.message,
    });
  }
};




module.exports = { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus, deleteComplaint, adminDeleteComplaint, getComplaintDeletionLogs, };

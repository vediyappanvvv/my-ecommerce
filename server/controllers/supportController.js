import Support from "../models/supportModel.js";
import sendIssueEmail from "../utils/sendIssueEmail.js";

const createIssue = async (req, res) => {

  try {

    const { issueType, orderId, description } = req.body;

    const image = req.file?.path || "";

    const newIssue = await Support.create({
      userId: req.user?._id,
      issueType,
      orderId,
      description,
      image
    });

    await sendIssueEmail({
      userName: req.user?.name || "Customer",
      email: req.user?.email || "No Email",
      orderId,
      issueType,
      description
    });

    res.json({
      success: true,
      message: "Issue submitted",
      newIssue
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }

};

export { createIssue };
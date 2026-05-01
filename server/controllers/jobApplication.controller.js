import Job from "../models/job.model.js";
import JobApplication from "../models/jobApplication.model.js";
import sendEmail from "../utils/sendEmail.js";

export const applyJob = async (req, res) => {

  try {

    const {
      jobId,
      name,
      email,
      phone,
      experience,
      education,
      resume,
      message,
    } = req.body;

    // ==========================
    // Basic Validation
    // ==========================

    if (!jobId || !name || !email || !experience || !resume?.url) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    // ==========================
    // Check Job Exists
    // ==========================

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // ==========================
    // Save Application
    // ==========================

    const application = await JobApplication.create({
      jobId,
      jobTitle: job.title,
      name,
      email,
      phone,
      experience,
      education,
      resume,
      message,
    });

    // ==========================
    // Resume Download URL (STABLE METHOD)
    // ==========================

   const downloadUrl = resume.url + "?response-content-disposition=attachment";

    // ==========================
    // Email To HR
    // ==========================

    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Job Application – ${job.title}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6">

          <h2 style="color:#0A1931">New Job Application</h2>

          <p><strong>Position:</strong> ${job.title}</p>

          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "-"}</p>
          <p><strong>Experience:</strong> ${experience}</p>
          <p><strong>Education:</strong> ${education || "-"}</p>

          <p>
            <strong>Resume:</strong><br/>
            <a 
              href="${downloadUrl}"
              target="_blank"
              style="
                background:#ff8f00;
                padding:10px 16px;
                color:#fff;
                text-decoration:none;
                border-radius:6px;
                font-weight:600;
                display:inline-block;
                margin-top:6px;
              "
            >
              Download Resume
            </a>
          </p>

          <p><strong>Message:</strong><br/>${message || "-"}</p>

          <hr/>
          <p style="font-size:12px;color:#777">
            ShreyaNix Careers System – Automated Hiring Notification
          </p>

        </div>
      `,
    });

    // ==========================
    // Success Response
    // ==========================

    res.status(201).json({
      message: "Application submitted successfully",
      applicationId: application._id,
    });

  } catch (error) {

    console.error("Apply Job Error:", error);

    res.status(500).json({
      message: "Internal server error",
    });

  }
};

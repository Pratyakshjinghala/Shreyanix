import Contact from "../models/Contact.model.js";
import sendEmail from "../utils/sendEmail.js";

/* ================= CREATE CONTACT (PUBLIC) ================= */
export const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !subject || !message) {
      return res
        .status(400)
        .json({ message: "All fields are required" });
    }

    // Save to DB
    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    // Send email to admin
    try{
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Enquiry – ${subject}`,
      html: `
        <h3>New Contact Enquiry</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });
    } catch (err) {
  console.error("Email error:", err.message);
}

    res.status(201).json({
      message: "Your enquiry has been sent successfully",
    });
  } catch (error) {
    console.error("Contact create error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET ALL CONTACTS (ADMIN) ================= */
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({
      createdAt: -1,
    });
    res.json(contacts);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET SINGLE CONTACT (ADMIN) ================= */
export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res
        .status(404)
        .json({ message: "Enquiry not found" });
    }

    // mark as read
    if (!contact.isRead) {
      contact.isRead = true;
      await contact.save();
    }

    res.json(contact);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

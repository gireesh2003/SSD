import { RequestHandler } from "express";

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  inquiryType: string;
  message: string;
}

export const handleContact: RequestHandler = (req, res) => {
  const { name, email, phone, inquiryType, message } =
    req.body as ContactFormData;

  // Validate required fields
  if (!name || !email || !message) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  // Log the contact form submission
  console.log("Contact form submitted:", {
    name,
    email,
    phone,
    inquiryType,
    message,
    timestamp: new Date().toISOString(),
  });

  // TODO: In production, send email or store in database
  // For now, just return success

  res.json({
    success: true,
    message: "Thank you for contacting us. We will get back to you soon.",
  });
};

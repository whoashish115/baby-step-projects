import mail from "../../utils/mail";

export default async function handler(req, res) {
  const { name, email, message, phone, subject } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ msg: "please add all the fields" });
  await mail("Patient Appointment",
    `<h2>New Message</h2> 
    <strong>Name</strong> : ${name} <br/> 
    <strong>Email</strong> : ${email} <br/>
    <strong>Phone</strong> : ${phone} <br/>
    <strong>Subject</strong> : ${subject} <br/>
    <strong>Message</strong> : ${message} `
  );
  res.status(200).json({ msg: "Congratulations! Your appointment request has been successfully submitted. Our team will review your request and confirm your appointment shortly. Thank you for choosing us for your physiotherapy needs." });
}

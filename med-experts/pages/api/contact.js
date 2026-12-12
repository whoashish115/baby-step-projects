import mail from "../../utils/mail";

export default async function handler(req, res) {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ msg: "please add all the fields" });
  await mail("New User Contacted",
    `<h2>New Message</h2> <strong>Name</strong> : ${name} <br/> <strong>Email</strong> : ${email} <br/> <strong>Message</strong> : ${message} `
  );
  res.status(200).json({ msg: "Thank you for reaching out to us! Your message has been successfully received. We will get back to you as soon as possible to assist with your inquiry." });
}

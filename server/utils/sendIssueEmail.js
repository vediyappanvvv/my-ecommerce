import resend from "../configs/resend.js";



const sendIssueEmail = async ({
  userName,
  email,
  orderId,
  issueType,
  description
}) => {

  await resend.emails.send({

    from: "Support <onboarding@resend.dev>",

    to: ["vediyappanvvv@gmail.com"],

    subject: "New Customer Issue",

    html: `
      <h2>New Support Issue</h2>

      <p><strong>User:</strong> ${userName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Issue Type:</strong> ${issueType}</p>

      <p><strong>Description:</strong></p>
      <p>${description}</p>
    `
  });

};

export default sendIssueEmail;
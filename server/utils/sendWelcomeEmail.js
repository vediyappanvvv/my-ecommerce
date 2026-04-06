import resend from "../configs/resend.js";

const sendWelcomeEmail = async ({ userName, email }) => {

  await resend.emails.send({

    from: "Welcome <onboarding@resend.dev>",

    to: [email],

    subject: "Welcome to Our Store",

    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px;">
        <h2>Welcome to Our Store, ${userName}! 🎉</h2>
        
        <p>Hi ${userName},</p>
        
        <p>Thank you for registering with us. We're excited to have you as part of our community!</p>
        
        <p>You can now:</p>
        <ul>
          <li>Browse our exclusive products</li>
          <li>Add items to your cart</li>
          <li>Track your orders</li>
          <li>Manage your profile</li>
        </ul>
        
        <p>If you have any questions, feel free to reach out to our support team.</p>
        
        <p>Happy Shopping!</p>
        
        <p>Best regards,<br/>Our Team</p>
      </div>
    `
  });

};

export default sendWelcomeEmail;

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
         host: 'smtp.zoho.in',
         port: 465,
         secure: true,
         auth: {
                  user: process.env.EMAIL_USER,
                  pass: process.env.EMAIL_PASS,
         },
});

const sendWelcomeEmail = async ({ email, ownerName, businessName }) => {
         try {
                  const mailOptions = {
                           from: `UtsavMate <${process.env.EMAIL_USER}>`,
                           to: email,
                           subject: 'Welcome to UtsavMate! Your Vendor Registration is Successful 🎉',
                           html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; line-height: 1.6;">
                <h2 style="color: #fca311; text-align: center;">Welcome to UtsavMate! 🎊</h2>
                <p>Hi <strong>${ownerName}</strong>,</p>
                <p>Congratulations! Your business, <strong>${businessName}</strong>, has been successfully registered on UtsavMate.</p>
                <p>We are thrilled to have you onboard as a vendor. Our platform connects you with customers looking for the best wedding services in your area.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="https://vendor.utsavmate.in/login" style="background-color: #fca311; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                        Log In to Your Dashboard
                    </a>
                </div>

                <p>From your dashboard, you can update your profile, manage your services, and view customer enquiries.</p>
                
                <hr style="border: none; border-top: 1px solid #ccc; margin: 30px 0;" />
                <p style="font-size: 12px; color: #777; text-align: center;">
                    If you did not sign up for this account, please ignore this email.<br/>
                    &copy; ${new Date().getFullYear()} UtsavMate. All rights reserved.
                </p>
            </div>
            `,
                  };

                  const info = await transporter.sendMail(mailOptions);
                  console.log(`Welcome email sent successfully to ${email}. Message ID: ${info.messageId}`);
         } catch (error) {
                  // We log the error but don't throw it so it doesn't break the signup flow
                  console.error('Error sending welcome email:', error.message);
         }
};

module.exports = { sendWelcomeEmail };

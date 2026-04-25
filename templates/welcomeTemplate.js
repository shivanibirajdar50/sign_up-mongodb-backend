const welcomeTemplate = (name) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Welcome Email</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, sans-serif;">

  <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:auto; background-color:#ffffff;">

    <!-- Header -->
    <tr>
      <td style="background-color:#2e7d32; padding:20px; text-align:center; color:#ffffff; font-size:24px; font-weight:bold;">
        🎉 Welcome to LeadSoft
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="padding:30px; color:#333333; font-size:16px; line-height:1.6;">

        <p style="font-size:20px; font-weight:bold; margin:0 0 10px;">
          Hi ${name},
        </p>

        <p style="margin:0 0 15px;">
          Your account has been successfully created. We're excited to have you onboard!
        </p>

        <p style="margin:0 0 25px;">
          Start your journey towards placement success with our structured programs, coding practice, and live sessions.
        </p>

        <!-- Button -->
        <div style="text-align:center; margin:30px 0;">
          <a href="#"
             style="background-color:#2e7d32; color:#ffffff; text-decoration:none; padding:12px 25px; border-radius:5px; display:inline-block; font-weight:bold;">
            🚀 Get Started
          </a>
        </div>

        <p style="font-size:14px; color:#666666;">
          If you have any questions, feel free to reply to this email.
        </p>

      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color:#f4f4f4; text-align:center; padding:15px; font-size:12px; color:#888888;">
        © 2025 LeadSoft Placement Academy<br>
        All Rights Reserved
      </td>
    </tr>

  </table>

</body>
</html>
`;
};

module.exports = welcomeTemplate;
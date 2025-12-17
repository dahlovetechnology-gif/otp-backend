const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const DEFAULT_OTP = "123456";

app.post("/send-otp", (req, res) => {
  const { method, to } = req.body;
  console.log(`Sending OTP ${DEFAULT_OTP} via ${method} to ${to}`);
  res.json({ success: true, message: `OTP sent via ${method} to ${to}`, otp: DEFAULT_OTP });
});

app.post("/verify-otp", (req, res) => {
  const { otp } = req.body;
  if (otp === DEFAULT_OTP) res.json({ success: true });
  else res.json({ success: false });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

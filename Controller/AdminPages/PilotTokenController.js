const PilotToken = require("../../Schema/AdminPages/PilotTokenSchema");

const saveToken = async (req, res) => {
  try {
    const { token, pilotId } = req.body;
    if (!token) return res.status(400).json({ error: "No token" });

    await PilotToken.findOneAndUpdate(
      { token },
      { token, pilotId },
      { upsert: true, new: true }
    );
    console.log("✅ Token saved:", token);
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};


module.exports={
    saveToken
}
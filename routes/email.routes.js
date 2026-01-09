const express = require("express");
const router = express.Router();
const emailService = require("../services/email.service");
router.get("/health", async (req, res) => {

    res.status(200).send({ status: "Email Service is up." });
});

router.post("/send", async (req, res) => {
    const { to, subject, text, html } = req.body;
    try {
        await emailService.sendEmail(to, subject, text, html);
        res.status(200).send({ message: "Email sent successfully." });
    }
    catch (err) {
        res.status(500).send({ error: err.message });
    }
})


module.exports = router;

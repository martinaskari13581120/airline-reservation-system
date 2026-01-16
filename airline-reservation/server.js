const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/reserve", async (req, res) => {
    const { email, flightDate, returnDate, roundTrip } = req.body;

    const today = new Date().setHours(0,0,0,0);
    const flight = new Date(flightDate).setHours(0,0,0,0);

    if (flight <= today) {
        return res.send("<h2>Reservation unsuccessful: Flight date must be in the future.</h2>");
    }

    if (roundTrip && returnDate) {
        const returnD = new Date(returnDate).setHours(0,0,0,0);
        if (returnD <= flight) {
            return res.send("<h2>Reservation unsuccessful: Return date must be after flight date.</h2>");
        }
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: "martin13581120askari@gmail.com", pass: "kbdc gmrr jpxz drgz" }
    });

    await transporter.sendMail({
        from: "martin13581120askari@gmail.com",
        to: email,
        subject: "Your Reservation is Confirmed",
        text: "Thank you for reserving your airline ticket!"
    });

    res.send("<h2>Thank you! Your ticket has been reserved successfully.</h2>");
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

require("dotenv").config();

const model = require("./utils/geminiClient");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const {generateOTP , saveOTP , verifyOTP} = require("./utils/otpStore");
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Scheme = require("./models/schema");
const User = require("./models/user");


const authMiddleware = require("./middleware/auth");

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

app.use(express.static(path.join(__dirname , "public")));

main().then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/yognaSathi");
};


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/" ,async (req , res) => {
    try {
        const schemes = await Scheme.find({});
        res.render("home", { schemes });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

// app.get("/username/:name" , (req , res) => {
//     console.log(req.params);
//     res.send("hello i am listening");
// });

app.get("/api/schemes" , async (req , res) => {
    try {
        const schemes = await Scheme.find({});
        res.json ({
            success : true , 
            count : schemes.length ,
            data : schemes
        });
    } catch (err) {
        res.status(500).json({
            success : false,
            message : "Server error"
        });
    }
});


// GET /api/schemes/:id - ek scheme ka detail
app.get("/api/schemes/:id", async (req, res) => {
    try {
        const scheme = await Scheme.findOne({ id: req.params.id });
        
        if (!scheme) {
            return res.status(404).json({
                success: false,
                message: "Scheme not found"
            });
        }
        
        res.json({
            success: true,
            data: scheme
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});


// POST /api/eligibility-check
app.post("/api/eligibility-check", async (req, res) => {
    try {
        const { age, occupation, gender, category, landOwnership, bplStatus, state } = req.body;

        // Server side validation
        if (!age || !occupation || !gender || !category) {
            return res.status(400).json({
                success: false,
                message: "Age, occupation, gender aur category required hai"
            });
        }

        if (age < 18 || age > 100) {
            return res.status(400).json({
                success: false,
                message: "Age 18 se 100 ke beech honi chahiye"
            });
        }

        // Saari schemes lao DB se
        const allSchemes = await Scheme.find({});

        // Matching logic
        const matchedSchemes = allSchemes.filter(scheme => {

            // PM Kisan
            if (scheme.id === "pm-kisan") {
                return occupation === "farmer" && landOwnership === true;
            }

            // Ayushman Bharat
            if (scheme.id === "ayushman-bharat-pmjay") {
                return bplStatus === true;
            }

            // PMAY Gramin
            if (scheme.id === "pm-awas-yojana-gramin") {
                return bplStatus === true;
            }

            // Ujjwala Yojana
            if (scheme.id === "pm-ujjwala-yojana") {
                return gender === "female" && bplStatus === true;
            }

            // Fasal Bima
            if (scheme.id === "pm-fasal-bima-yojana") {
                return occupation === "farmer" && age >= 18 && age <= 70;
            }

            // Kisan Credit Card
            if (scheme.id === "kisan-credit-card") {
                return occupation === "farmer";
            }

            // Old Age Pension
            if (scheme.id === "ignoaps-old-age-pension") {
                return age >= 60 && bplStatus === true;
            }

            // Widow Pension
            if (scheme.id === "ignwps-widow-pension") {
                return gender === "female" && age >= 40 && age <= 79 && bplStatus === true;
            }

            return false;
        });

        res.json({
            success: true,
            count: matchedSchemes.length,
            data: matchedSchemes
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});




// Step 1: User phone number bhejta hai - OTP generate hoga
// GET /signup - form dikhao
app.get("/signup", (req, res) => {
    res.render("signup");
});

// POST /send-otp - form submit hone pe (GET se POST mein change)
app.post("/send-otp", (req, res) => {
    const { phone } = req.body;
    
    // Server side validation
    if (!phone || phone.length !== 10 || !/^[0-9]{10}$/.test(phone)) {
        return res.render("signup", { 
            error: "Valid 10 digit phone number dalein" 
        });
    }
    
    const otp = generateOTP();
    saveOTP(phone, otp);
    
    console.log(`OTP for ${phone} is: ${otp}`);
    
    // OTP verify page pe bhejo
    res.redirect(`/verify?phone=${phone}`);
});


// GET /verify - OTP form dikhao
app.get("/verify", (req, res) => {
    const { phone } = req.query;
    res.render("verify-otp", { phone });
});

// POST /verify-otp - OTP check karo (GET wala remove karo)
app.post("/verify-otp", (req, res) => {
    const { phone, otp } = req.body;

    // Server side validation
    if (!otp || otp.length !== 4 || !/^[0-9]{4}$/.test(otp)) {
        return res.render("verify-otp", { 
            phone, 
            error: "Valid 4 digit OTP dalein" 
        });
    }

    const isValid = verifyOTP(phone, otp);

    if (isValid) {
        const token = jwt.sign(
            { phone: phone },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Login ke baad eligibility page pe bhejo
        res.redirect("/eligibility");
    } else {
        res.render("verify-otp", { 
            phone, 
            error: "OTP galat hai ya expire ho gaya — dobara try karo" 
        });
    }
});

// GET /eligibility - form dikhao
app.get("/eligibility", (req, res) => {
    res.render("eligibility");
});

// POST /eligibility - form submit hone pe matching karo
app.post("/eligibility", async (req, res) => {
    try {
        let { age, gender, state, category, occupation, 
              landOwnership, bplStatus } = req.body;

        // Server side validation
        if (!age || !gender || !state || !category || !occupation) {
            return res.render("eligibility", {
                error: "Sabhi starred (*) fields bharna zaroori hai"
            });
        }

        age = parseInt(age);
        if (isNaN(age) || age < 18 || age > 100) {
            return res.render("eligibility", {
                error: "Valid age dalein (18-100)"
            });
        }

        // Boolean convert karo
        landOwnership = landOwnership === "true";
        bplStatus = bplStatus === "true";

        // Saari schemes lao
        const allSchemes = await Scheme.find({});

        // Matching logic
        const matchedSchemes = allSchemes.filter(scheme => {
            if (scheme.id === "pm-kisan") {
                return occupation === "farmer" && landOwnership === true;
            }
            if (scheme.id === "ayushman-bharat-pmjay") {
                return bplStatus === true;
            }
            if (scheme.id === "pm-awas-yojana-gramin") {
                return bplStatus === true;
            }
            if (scheme.id === "pm-ujjwala-yojana") {
                return gender === "female" && bplStatus === true;
            }
            if (scheme.id === "pm-fasal-bima-yojana") {
                return occupation === "farmer" && age >= 18 && age <= 70;
            }
            if (scheme.id === "kisan-credit-card") {
                return occupation === "farmer";
            }
            if (scheme.id === "ignoaps-old-age-pension") {
                return age >= 60 && bplStatus === true;
            }
            if (scheme.id === "ignwps-widow-pension") {
                return gender === "female" && age >= 40 
                       && age <= 79 && bplStatus === true;
            }
            return false;
        });

        // Results page pe bhejo
        res.render("result", { 
            matchedSchemes, 
            userProfile: { age, gender, state, category, occupation, 
                          landOwnership, bplStatus }
        });

    } catch (err) {
        console.log(err);
        res.status(500).send("Server error");
    }
});

app.get("/my-schemes", authMiddleware, (req, res) => {
    res.send(`Welcome ${req.user.phone} - Tumhari schemes yahan dikhegi!`);
});

app.get("/schemes/:id", async (req, res) => {
    try {
        const scheme = await Scheme.findOne({ id: req.params.id });
        if (!scheme) {
            return res.status(404).send("Scheme not found");
        }
        res.render("scheme-detail", { scheme });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

app.get("/schemes", async (req, res) => {
    try {
        const schemes = await Scheme.find({});
        res.render("schemes", { schemes });
    } catch (err) {
        res.status(500).send("Server error");
    }
});


// POST /api/ai-match - natural language se eligibility check + matching
app.post("/api/ai-match", async (req, res) => {
    try {
        const { userText } = req.body;

        if (!userText || userText.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Kuch likhein ya boliye apni jaankari"
            });
        }

        if (userText.length > 500) {
            return res.status(400).json({
                success: false,
                message: "Text bahut lamba hai, chota likhein"
            });
        }

        const prompt = `Tum ek data extraction assistant ho. Neeche diye gaye Hindi/Hinglish text se user ki details nikalo aur SIRF JSON format mein jawab do, koi aur text mat likho.

Text: "${userText}"

JSON format ye hona chahiye:
{
  "age": number ya null,
  "gender": "male" ya "female" ya "other" ya null,
  "state": string ya null,
  "category": "SC" ya "ST" ya "OBC" ya "General" ya null,
  "occupation": "farmer" ya "laborer" ya "self-employed" ya "unemployed" ya "student" ya "other" ya null,
  "landOwnership": true ya false ya null,
  "bplStatus": true ya false ya null
}

Agar koi field text mein nahi mili, to use null rakho - khud se assume mat karo.
Sirf JSON return karo, koi explanation nahi.`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        const cleanJson = responseText.replace(/```json|```/g, "").trim();
        const extractedData = JSON.parse(cleanJson);

        // Server side validation - agar zaroori fields missing hain
        const { age, gender, occupation, category, landOwnership, bplStatus } = extractedData;

        if (!age || !occupation) {
            return res.json({
                success: true,
                needsMoreInfo: true,
                extractedProfile: extractedData,
                message: "Kuch jaankari aur chahiye - jaise age aur occupation"
            });
        }

        // Matching engine (same logic jo /eligibility route mein hai)
        const allSchemes = await Scheme.find({});

        const matchedSchemes = allSchemes.filter(scheme => {
            if (scheme.id === "pm-kisan") {
                return occupation === "farmer" && landOwnership === true;
            }
            if (scheme.id === "ayushman-bharat-pmjay") {
                return bplStatus === true;
            }
            if (scheme.id === "pm-awas-yojana-gramin") {
                return bplStatus === true;
            }
            if (scheme.id === "pm-ujjwala-yojana") {
                return gender === "female" && bplStatus === true;
            }
            if (scheme.id === "pm-fasal-bima-yojana") {
                return occupation === "farmer" && age >= 18 && age <= 70;
            }
            if (scheme.id === "kisan-credit-card") {
                return occupation === "farmer";
            }
            if (scheme.id === "ignoaps-old-age-pension") {
                return age >= 60 && bplStatus === true;
            }
            if (scheme.id === "ignwps-widow-pension") {
                return gender === "female" && age >= 40 && age <= 79 && bplStatus === true;
            }
            return false;
        });

        res.json({
            success: true,
            extractedProfile: extractedData,
            matchedSchemes: matchedSchemes,
            count: matchedSchemes.length
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "AI processing mein error aaya"
        });
    }
});

// POST /api/chat - follow-up questions ka jawab
app.post("/api/chat", async (req, res) => {
    try {
        const { question, schemeId } = req.body;

        if (!question || question.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Sawaal likhein"
            });
        }

        if (question.length > 300) {
            return res.status(400).json({
                success: false,
                message: "Sawaal chota likhein"
            });
        }

        // Scheme ka data lao agar schemeId diya hai
        let schemeContext = "";
        if (schemeId) {
            const scheme = await Scheme.findOne({ id: schemeId });
            if (scheme) {
                schemeContext = `Scheme details: ${JSON.stringify(scheme)}`;
            }
        }

        const prompt = `Tum YojanaSaathi ke AI assistant ho - rural Indian users ko government schemes ke baare mein madad karte ho.

${schemeContext}

User ka sawaal: "${question}"

Hindi mein simple, clear jawab do (2-3 lines mein). Agar tumhe exact jawab nahi pata, to official website check karne ko bolo. Kabhi bhi galat information mat do.`;

        const result = await model.generateContent(prompt);
        const answer = result.response.text();

        res.json({
            success: true,
            answer: answer
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});


app.get("/ai-eligibility", (req, res) => {
    res.render("ai-eligibility");
});


app.get("/logout" , (req , res)=> {
    res.clearCookie("token");
    res.send("Logged out auccessfully!");
});

app.listen(8080 , () => {
    console.log("server is running at port 8080");
});

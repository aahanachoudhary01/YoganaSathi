require("dotenv").config();
// const firebaseAuth = require("./utils/firebaseAdmin");

const model = require("./utils/geminiClient");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const { generateOTP, saveOTP, verifyOTP } = require("./utils/otpStore");
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Scheme = require("./models/schema");
const User = require("./models/user");
const i18next = require("i18next");
const Backend = require("i18next-fs-backend");
const i18nextMiddleware = require("i18next-http-middleware");


const authMiddleware = require("./middleware/auth");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

main().then(() => {
    console.log("connected to DB");
})
    .catch((err) => {
        console.log(err);
    });
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/yognaSathi");
};


i18next
    .use(Backend)
    .use(i18nextMiddleware.LanguageDetector)
    .init({
        backend: {
            loadPath: path.join(__dirname, "locales/{{lng}}/translation.json")
        },
        fallbackLng: "hi",
        preload: ["hi", "en"],
        detection: {
            order: ["querystring", "cookie"],  // querystring PEHLE check ho
            caches: ["cookie"],
            lookupCookie: "lang",
            lookupQuerystring: "lang"
        }
    });


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(i18nextMiddleware.handle(i18next));

// FIX: t() function ko EJS views mein available banao
app.use((req, res, next) => {
    res.locals.t = req.t;
    res.locals.currentLang = req.language;

    // JWT token check karo — logged in hai to currentUser set karo
    const token = req.cookies.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            res.locals.currentUser = decoded;
        } catch (err) {
            res.locals.currentUser = null;
        }
    } else {
        res.locals.currentUser = null;
    }
    next();
});


app.get("/", async (req, res) => {
    try {
        // Agar language pehle se set nahi hai to choose-language pe bhejo
        if (!req.cookies.lang) {
            return res.redirect("/choose-language");
        }
        const schemes = await Scheme.find({});
        res.render("home", { schemes, currentLang: req.language });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

// Language selection page
app.get("/choose-language", (req, res) => {
    res.render("choose-language");
});

// Language set karo aur homepage pe bhejo
app.get("/set-language", (req, res) => {
    const { lang } = req.query;
    if (lang === "hi" || lang === "en") {
        res.cookie("lang", lang, { maxAge: 30 * 24 * 60 * 60 * 1000 }); // 30 din
    }
    res.redirect("/");
});

app.get("/api/schemes", async (req, res) => {
    try {
        const schemes = await Scheme.find({});
        res.json({
            success: true,
            count: schemes.length,
            data: schemes
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});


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


app.post("/api/eligibility-check", async (req, res) => {
    try {
        const { age, occupation, gender, category, landOwnership, bplStatus, state } = req.body;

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


app.get("/signup", (req, res) => {
    res.render("signup", { query: req.query });
});

app.post("/send-otp", (req, res) => {
    const { phone } = req.body;
    
    if (!phone || phone.length !== 10 || !/^[0-9]{10}$/.test(phone)) {
        return res.render("signup", { 
            query: req.query,
            error: "Valid 10 digit phone number dalein" 
        });
    }
    
    const otp = generateOTP();
    saveOTP(phone, otp);
    
    console.log(`OTP for ${phone} is: ${otp}`);
    
    res.redirect(`/verify?phone=${phone}`);
});



app.get("/verify", (req, res) => {
    const { phone } = req.query;
    res.render("verify-otp", { phone });
});

app.post("/verify-otp", (req, res) => {
    const { phone, otp } = req.body;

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

        res.redirect("/eligibility");
    } else {
        res.render("verify-otp", { 
            phone, 
            error: "OTP galat hai ya expire ho gaya — dobara try karo" 
        });
    }
});

app.get("/eligibility", authMiddleware, (req, res) => {
    res.render("eligibility");
});

app.post("/eligibility", authMiddleware, async (req, res) => {
    try {
        let { age, gender, state, category, occupation, 
              landOwnership, bplStatus } = req.body;

            const currentLang = req.language;

        // Server side validation
        if (!age || !gender || !state || !category || !occupation || 
            !landOwnership || !bplStatus) {
            return res.render("eligibility", {
                error: "सभी फ़ील्ड भरना आवश्यक है — Please fill all fields"
            });
        }

        age = parseInt(age);
        if (isNaN(age) || age < 18 || age > 100) {
            return res.render("eligibility", {
                error: "कृपया सही आयु दर्ज करें (18-100) — Please enter valid age"
            });
        }

        // baaki code same rahega...
        // Radio buttons bhi check karo — ye naya add karo
        if (!landOwnership || !bplStatus) {
            return res.render("eligibility", {
                error: currentLang === 'en' ?
                    "Please select Land Ownership and BPL status" :
                    "कृपया भूमि स्वामित्व और BPL स्थिति चुनें"
            });
        }

        landOwnership = landOwnership === "true";
        bplStatus = bplStatus === "true";

   const allSchemes = await Scheme.find({});

const schemeResults = allSchemes.map(scheme => {
    let eligible = false;
    let reasons = []; // why not eligible
    let conditions = []; // what would make eligible

    if (scheme.id === "pm-kisan") {
        if (occupation !== "farmer") {
            reasons.push(currentLang === 'en' ? 
                "Occupation must be Farmer" : 
                "पेशा किसान होना चाहिए");
            conditions.push(currentLang === 'en' ? 
                "If you are a farmer" : 
                "यदि आप किसान हैं");
        }
        if (landOwnership !== true) {
            reasons.push(currentLang === 'en' ? 
                "Must own agricultural land" : 
                "कृषि भूमि का स्वामित्व होना चाहिए");
            conditions.push(currentLang === 'en' ? 
                "If you own land" : 
                "यदि आपके पास जमीन है");
        }
        eligible = occupation === "farmer" && landOwnership === true;
    }

    else if (scheme.id === "ayushman-bharat-pmjay") {
        if (bplStatus !== true) {
            reasons.push(currentLang === 'en' ? 
                "BPL card required" : 
                "BPL कार्ड होना आवश्यक है");
            conditions.push(currentLang === 'en' ? 
                "If you have BPL card" : 
                "यदि आपके पास BPL कार्ड है");
        }
        eligible = bplStatus === true;
    }

    else if (scheme.id === "pm-awas-yojana-gramin") {
        if (bplStatus !== true) {
            reasons.push(currentLang === 'en' ? 
                "BPL card required" : 
                "BPL कार्ड होना आवश्यक है");
            conditions.push(currentLang === 'en' ? 
                "If you have BPL card" : 
                "यदि आपके पास BPL कार्ड है");
        }
        eligible = bplStatus === true;
    }

    else if (scheme.id === "pm-ujjwala-yojana") {
        if (gender !== "female") {
            reasons.push(currentLang === 'en' ? 
                "Only for women" : 
                "केवल महिलाओं के लिए है");
            conditions.push(currentLang === 'en' ? 
                "If applicant is female" : 
                "यदि आवेदक महिला हैं");
        }
        if (bplStatus !== true) {
            reasons.push(currentLang === 'en' ? 
                "BPL card required" : 
                "BPL कार्ड होना आवश्यक है");
            conditions.push(currentLang === 'en' ? 
                "If you have BPL card" : 
                "यदि आपके पास BPL कार्ड है");
        }
        eligible = gender === "female" && bplStatus === true;
    }

    else if (scheme.id === "pm-fasal-bima-yojana") {
        if (occupation !== "farmer") {
            reasons.push(currentLang === 'en' ? 
                "Occupation must be Farmer" : 
                "पेशा किसान होना चाहिए");
            conditions.push(currentLang === 'en' ? 
                "If you are a farmer" : 
                "यदि आप किसान हैं");
        }
        if (age < 18 || age > 70) {
            reasons.push(currentLang === 'en' ? 
                "Age must be between 18-70 years" : 
                "आयु 18-70 वर्ष के बीच होनी चाहिए");
        }
        eligible = occupation === "farmer" && age >= 18 && age <= 70;
    }

    else if (scheme.id === "kisan-credit-card") {
        if (occupation !== "farmer") {
            reasons.push(currentLang === 'en' ? 
                "Occupation must be Farmer" : 
                "पेशा किसान होना चाहिए");
            conditions.push(currentLang === 'en' ? 
                "If you are a farmer" : 
                "यदि आप किसान हैं");
        }
        eligible = occupation === "farmer";
    }

    else if (scheme.id === "ignoaps-old-age-pension") {
        if (age < 60) {
            reasons.push(currentLang === 'en' ? 
                `Age must be 60+ years (your age: ${age})` : 
                `आयु 60+ वर्ष होनी चाहिए (आपकी आयु: ${age})`);
            conditions.push(currentLang === 'en' ? 
                "When you turn 60" : 
                "जब आप 60 वर्ष के हो जाएं");
        }
        if (bplStatus !== true) {
            reasons.push(currentLang === 'en' ? 
                "BPL card required" : 
                "BPL कार्ड होना आवश्यक है");
            conditions.push(currentLang === 'en' ? 
                "If you have BPL card" : 
                "यदि आपके पास BPL कार्ड है");
        }
        eligible = age >= 60 && bplStatus === true;
    }

    else if (scheme.id === "ignwps-widow-pension") {
        if (gender !== "female") {
            reasons.push(currentLang === 'en' ? 
                "Only for widows (female)" : 
                "केवल विधवा महिलाओं के लिए");
            conditions.push(currentLang === 'en' ? 
                "If applicant is female widow" : 
                "यदि आवेदक विधवा महिला हैं");
        }
        if (age < 40 || age > 79) {
            reasons.push(currentLang === 'en' ? 
                `Age must be 40-79 years (your age: ${age})` : 
                `आयु 40-79 वर्ष होनी चाहिए (आपकी आयु: ${age})`);
        }
        if (bplStatus !== true) {
            reasons.push(currentLang === 'en' ? 
                "BPL card required" : 
                "BPL कार्ड होना आवश्यक है");
        }
        eligible = gender === "female" && age >= 40 && age <= 79 && bplStatus === true;
    }

    return { scheme, eligible, reasons, conditions };
});

const matchedSchemes = schemeResults
    .filter(r => r.eligible)
    .map(r => r.scheme);

const notEligibleSchemes = schemeResults
    .filter(r => !r.eligible)
    .slice(0, 4); // sirf 4 dikhao, sab nahi

res.render("result", { 
    matchedSchemes, 
    notEligibleSchemes,
    userProfile: { age, gender, state, category, occupation, 
                  landOwnership, bplStatus },
    currentLang: req.language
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
        res.render("scheme-detail", { scheme, currentLang: req.language });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

app.get("/schemes", async (req, res) => {
    try {
        const schemes = await Scheme.find({});
        res.render("schemes", { schemes, currentLang: req.language });
    } catch (err) {
        res.status(500).send("Server error");
    }
});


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

        const { age, gender, occupation, category, landOwnership, bplStatus } = extractedData;

        if (!age || !occupation) {
            return res.json({
                success: true,
                needsMoreInfo: true,
                extractedProfile: extractedData,
                message: "Kuch jaankari aur chahiye - jaise age aur occupation"
            });
        }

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

// Firebase token verify karke JWT banao
// app.post("/verify-firebase", async (req, res) => {
//     try {
//         const { idToken, phone } = req.body;

//         if (!idToken || !phone) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Token aur phone number required hai"
//             });
//         }

//         // Firebase token verify karo
//         // const decodedToken = await firebaseAuth.verifyIdToken(idToken);

//         // if (!decodedToken.phone_number) {
//         //     return res.status(401).json({
//         //         success: false,
//         //         message: "Invalid token"
//         //     });
//         // }

//         // // User DB mein save karo agar nahi hai
//         // let user = await User.findOne({ phone: decodedToken.phone_number });
//         // if (!user) {
//         //     user = new User({ phone: decodedToken.phone_number });
//         //     await user.save();
//         // }

//         // JWT token banao
//         const token = jwt.sign(
//             { phone: decodedToken.phone_number },
//             process.env.JWT_SECRET,
//             { expiresIn: "7d" }
//         );

//         res.cookie("token", token, {
//             httpOnly: true,
//             maxAge: 7 * 24 * 60 * 60 * 1000
//         });

//         res.json({ success: true });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({
//             success: false,
//             message: "Verification failed"
//         });
//     }
// });
// app.get("/ai-eligibility", authMiddleware ,  (req, res) => {
//     res.render("ai-eligibility");
// });

app.get("/csc-centers", authMiddleware, (req, res) => {
    res.render("csc-centers");
});


app.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/");
});

// 404 handler 
app.use((req, res) => {
    res.status(404).render("404");
});

app.listen(8080, () => {
    console.log("server is running at port 8080");
});
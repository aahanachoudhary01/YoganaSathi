// YojanaSaathi - Voice + AI Eligibility Check

const micBtn = document.getElementById("micBtn");
const userText = document.getElementById("userText");
const submitBtn = document.getElementById("submitBtn");
const listeningIndicator = document.getElementById("listeningIndicator");
const loadingIndicator = document.getElementById("loadingIndicator");
const errorBox = document.getElementById("errorBox");
const resultsContainer = document.getElementById("resultsContainer");
const charCount = document.getElementById("charCount");

let currentLang = "hi-IN"; // default Hindi

// Character counter
userText.addEventListener("input", () => {
    charCount.textContent = userText.value.length;
});

// Language toggle
const langToggle = document.getElementById("langToggle");
const currentLangLabel = document.getElementById("currentLang");
langToggle.addEventListener("click", () => {
    if (currentLang === "hi-IN") {
        currentLang = "en-IN";
        currentLangLabel.textContent = "English";
    } else {
        currentLang = "hi-IN";
        currentLangLabel.textContent = "Hindi";
    }
});

// ===== VOICE INPUT (Web Speech API) =====
function startVoiceInput() {
    // Browser support check
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        showError("Aapka browser voice input support nahi karta. Chrome use karein.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = currentLang;
    recognition.continuous = false;
    recognition.interimResults = false;

   recognition.onstart = () => {
    listeningIndicator.style.display = "block";
    micBtn.disabled = true;
    userText.value = ""; // ✅ mic dabate hi clear ho jaye
    charCount.textContent = "0";
};

    recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    userText.value = transcript; // ✅ replace karo, append nahi
    charCount.textContent = userText.value.length;
};

    recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
            showError("Microphone permission allow karein browser settings mein");
        } else {
            showError("Voice samajh nahi aaya, dobara try karein");
        }
    };

    recognition.onend = () => {
        listeningIndicator.style.display = "none";
        micBtn.disabled = false;
    };

    recognition.start();
}

micBtn.addEventListener("click", startVoiceInput);

// ===== SUBMIT TO AI =====
function showError(msg) {
    errorBox.textContent = "⚠️ " + msg;
    errorBox.style.display = "block";
    setTimeout(() => { errorBox.style.display = "none"; }, 5000);
}

submitBtn.addEventListener("click", async () => {
    const text = userText.value.trim();

    // Client side validation
    if (text.length === 0) {
        showError("Pehle kuch likhein ya bolein");
        return;
    }
    if (text.length > 500) {
        showError("Text bahut lamba hai");
        return;
    }

    loadingIndicator.style.display = "block";
    resultsContainer.innerHTML = "";
    submitBtn.disabled = true;

    try {
        const response = await fetch("/api/ai-match", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userText: text })
        });

        const data = await response.json();
        loadingIndicator.style.display = "none";
        submitBtn.disabled = false;

        if (!data.success) {
            showError(data.message || "Kuch error aaya, dobara try karein");
            return;
        }

        if (data.needsMoreInfo) {
            showError(data.message || "Thodi aur jaankari chahiye - age aur occupation zaroor batayein");
            return;
        }

        renderResults(data);

    } catch (err) {
        loadingIndicator.style.display = "none";
        submitBtn.disabled = false;
        showError("Server se connect nahi ho paya, dobara try karein");
    }
});

function renderResults(data) {
    if (data.matchedSchemes.length === 0) {
        resultsContainer.innerHTML = `
            <div class="text-center">
                <h4>😔 Koi Scheme Match Nahi Hui</h4>
                <p class="text-muted">Apni details dobara check karein</p>
            </div>
        `;
        return;
    }

    let html = `<h4 class="text-center mb-4">🎉 Aapko ${data.matchedSchemes.length} Schemes Milti Hain!</h4>`;
    html += `<div class="row g-4">`;

    data.matchedSchemes.forEach((scheme, index) => {
        html += `
        <div class="col-md-6">
            <div class="result-card">
                <div class="result-card-header">
                    <span class="result-category">${escapeHtml(scheme.category)}</span>
                    <h5 class="result-title mt-2">${escapeHtml(scheme.name_hindi)}</h5>
                    <p class="result-name-en">${escapeHtml(scheme.name)}</p>
                </div>
                <div class="result-card-body">
                    <div class="result-benefit">
                        <span class="benefit-label">💰 Faayda:</span>
                        <p class="benefit-text">${escapeHtml(scheme.benefit)}</p>
                    </div>
                    <a href="/schemes/${escapeHtml(scheme.id)}" class="btn btn-primary-custom w-100 mt-3">
                        Full Detail →
                    </a>
                </div>
            </div>
        </div>`;
    });

    html += `</div>`;
    resultsContainer.innerHTML = html;
}

// XSS prevention - HTML escape karo
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
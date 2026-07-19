/**
 * SHIELD METRICS - Production Cybersecurity Module Logic File
 */

document.addEventListener("DOMContentLoaded", () => {
    // --- Application Constants & Asset Databases ---
    const COMMON_PASSWORDS = [
        "password", "123456", "123456789", "qwerty", "password123", "admin", 
        "welcome", "letmein", "asdfghjk", "security", "login", "corporate"
    ];

    const CYBER_TIPS = [
        "Tip: Length beats complexity. 16 characters beats 8 mixed variables.",
        "Fact: GPU matrices crack plain 8-character hashes within seconds.",
        "Tip: Utilize randomized phrases linked by symbols instead of single terms.",
        "Fact: Changing passwords cyclically without structural modifications reduces security.",
        "Quote: 'Entropy is the ultimate shield against systemic network observation.'"
    ];

    // --- State Variables ---
    let metricsChart = null;

    // --- Core Domestic UI Elements Target Cache ---
    const passwordInput = document.getElementById("passwordInput");
    const toggleVisibility = document.getElementById("toggleVisibility");
    const copyInputBtn = document.getElementById("copyInputBtn");
    const strengthText = document.getElementById("strengthText");
    const scoreText = document.getElementById("scoreText");
    const strengthBar = document.getElementById("strengthBar");
    const crackTimeText = document.getElementById("crackTimeText");
    const entropyText = document.getElementById("entropyText");
    const entropyInterpretation = document.getElementById("entropyInterpretation");
    const recommendationsList = document.getElementById("recommendationsList");
    const tipOfTheDay = document.getElementById("tipOfTheDay");
    
    // Generator Dom References
    const genDisplay = document.getElementById("generatedPasswordDisplay");
    const lengthSlider = document.getElementById("lengthSlider");
    const lengthVal = document.getElementById("lengthVal");
    const generateBtn = document.getElementById("generateBtn");
    const copyGenBtn = document.getElementById("copyGenBtn");
    
    // Config controls
    const themeToggle = document.getElementById("themeToggle");
    const exportReportBtn = document.getElementById("exportReportBtn");
    const clearHistoryBtn = document.getElementById("clearHistoryBtn");
    const historyTableBody = document.getElementById("historyTableBody");
    const toast = document.getElementById("toast");

    // --- Setup Initialization Iterators ---
    initApplication();

    function initApplication() {
        setupTipRotation();
        setupChart();
        renderHistory();
        registerEventListeners();
    }

    function setupTipRotation() {
        const selected = CYBER_TIPS[Math.floor(Math.random() * CYBER_TIPS.length)];
        if (tipOfTheDay) tipOfTheDay.textContent = selected;
    }

    function registerEventListeners() {
        passwordInput.addEventListener("input", handlePasswordAnalysis);
        
        toggleVisibility.addEventListener("click", () => {
            const current = passwordInput.type;
            passwordInput.type = current === "password" ? "text" : "password";
            toggleVisibility.innerHTML = current === "password" ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
        });

        copyInputBtn.addEventListener("click", () => handleClipboardCopy(passwordInput.value));
        copyGenBtn.addEventListener("click", () => handleClipboardCopy(genDisplay.textContent));

        lengthSlider.addEventListener("input", (e) => {
            lengthVal.textContent = e.target.value;
        });

        generateBtn.addEventListener("click", executePasswordGeneration);
        themeToggle.addEventListener("click", toggleThemeMode);
        exportReportBtn.addEventListener("click", triggerPDFExport);
        clearHistoryBtn.addEventListener("click", purgeAuditVault);
    }

    // --- Global Messaging Toast Control System ---
    function triggerToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    }

    function handleClipboardCopy(text) {
        if (!text || text === "Click Generate" || text === "Enter password to scan...") return;
        navigator.clipboard.writeText(text).then(() => {
            triggerToast("Copied successfully to Clipboard!");
        }).catch(() => {
            triggerToast("Failed copy allocation.");
        });
    }

    // --- Theme Manipulation Configurations ---
    function toggleThemeMode() {
        const body = document.body;
        if (body.classList.contains("dark-theme")) {
            body.classList.remove("dark-theme");
            body.classList.add("light-theme");
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            body.classList.remove("light-theme");
            body.classList.add("dark-theme");
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    // --- Mathematical Cryptographic Analytics Engine ---
    function handlePasswordAnalysis() {
        const pwd = passwordInput.value;
        
        if (!pwd) {
            resetDashboardState();
            return;
        }

        // Structural Parameter Determinations
        const hasUpper = /[A-Z]/.test(pwd);
        const hasLower = /[a-z]/.test(pwd);
        const hasNum = /[0-9]/.test(pwd);
        const hasSym = /[^A-Za-z0-9]/.test(pwd);
        const len = pwd.length;
        
        // Edge Patterns & Repeating Check Arrays
        const hasRepeats = /(.)\1{2,}/.test(pwd);
        const hasSequence = checkSequentialPatterns(pwd);
        const isCommon = COMMON_PASSWORDS.includes(pwd.toLowerCase());

        // Update Security Audit Checklist Graphics
        toggleChecklistElement("chk-len", len >= 12);
        toggleChecklistElement("chk-upper", hasUpper);
        toggleChecklistElement("chk-lower", hasLower);
        toggleChecklistElement("chk-num", hasNum);
        toggleChecklistElement("chk-sym", hasSym);
        toggleChecklistElement("chk-rep", !hasRepeats);
        toggleChecklistElement("chk-seq", !hasSequence);
        toggleChecklistElement("chk-com", !isCommon);

        // Compute Shannon Entropy Weights
        let poolSize = 0;
        if (hasLower) poolSize += 26;
        if (hasUpper) poolSize += 26;
        if (hasNum) poolSize += 10;
        if (hasSym) poolSize += 32;
        if (poolSize === 0) poolSize = 1;

        const entropy = Math.floor(len * Math.log2(poolSize));
        entropyText.textContent = `${entropy} bits`;
        interpretEntropy(entropy);

        // Complex Algorithmic Metric Scoring System
        let baseScore = 0;
        if (len >= 8) baseScore += 15;
        if (len >= 12) baseScore += 15;
        if (len >= 16) baseScore += 10;
        if (hasUpper) baseScore += 10;
        if (hasLower) baseScore += 10;
        if (hasNum) baseScore += 10;
        if (hasSym) baseScore += 15;
        
        // Deduct penalty scores for hazardous variations
        if (hasRepeats) baseScore -= 15;
        if (hasSequence) baseScore -= 15;
        if (isCommon) baseScore -= 40;

        const finalScore = Math.max(0, Math.min(100, baseScore));
        scoreText.textContent = `${finalScore}/100`;

        // Classification Categorization
        let status = "Very Weak";
        let color = "var(--clr-red)";
        
        if (finalScore >= 80) { status = "Very Strong"; color = "var(--clr-green)"; }
        else if (finalScore >= 65) { status = "Strong"; color = "var(--clr-cyan)"; }
        else if (finalScore >= 45) { status = "Medium"; color = "var(--clr-yellow)"; }
        else if (finalScore >= 25) { status = "Weak"; color = "var(--clr-purple)"; }

        strengthText.textContent = status;
        strengthText.style.color = color;
        strengthBar.style.width = `${finalScore}%`;
        strengthBar.style.backgroundColor = color;

        // Calculate Brute Force Projections
        const rawCracksSeconds = Math.pow(poolSize, len) / 1e10; // Assuming 10 Billion tests/sec
        crackTimeText.textContent = computeCrackDurationString(rawCracksSeconds);

        // Compile Mitigation Matrix
        compileMitigationDirectives(len, hasUpper, hasLower, hasNum, hasSym, hasRepeats, hasSequence, isCommon);
        
        // Adjust dynamic architectural chart layout
        updateChartMatrix(len, poolSize, finalScore);
    }

    function resetDashboardState() {
        strengthText.textContent = "Empty";
        strengthText.style.color = "var(--text-muted)";
        scoreText.textContent = "0/100";
        strengthBar.style.width = "0%";
        crackTimeText.textContent = "Instant";
        entropyText.textContent = "0 bits";
        entropyInterpretation.textContent = "";
        recommendationsList.innerHTML = '<p class="text-muted">Enter a password to populate security directives...</p>';
        
        const checks = ["chk-len", "chk-upper", "chk-lower", "chk-num", "chk-sym"];
        checks.forEach(id => toggleChecklistElement(id, false));
        ["chk-rep", "chk-seq", "chk-com"].forEach(id => toggleChecklistElement(id, true));

        updateChartMatrix(0, 0, 0);
    }

    function toggleChecklistElement(id, passed) {
        const el = document.getElementById(id);
        const label = el.querySelector('.check-text')?.textContent || el.textContent.replace(/^\s*./, '').trim();
        if (passed) {
            el.innerHTML = `<i class="fa-solid fa-circle-check text-success"></i> <span class="check-text">${label}</span>`;
        } else {
            el.innerHTML = `<i class="fa-solid fa-circle-xmark text-danger"></i> <span class="check-text">${label}</span>`;
        }
    }

    function checkSequentialPatterns(pwd) {
        const lower = pwd.toLowerCase();
        for (let i = 0; i < lower.length - 2; i++) {
            const code1 = lower.charCodeAt(i);
            const code2 = lower.charCodeAt(i + 1);
            const code3 = lower.charCodeAt(i + 2);
            if ((code2 === code1 + 1 && code3 === code2 + 1) || (code2 === code1 - 1 && code3 === code2 - 1)) {
                return true;
            }
        }
        return false;
    }

    function interpretEntropy(bits) {
        if (bits < 28) entropyInterpretation.textContent = "Crucially Weak: Will fall to offline optimization sets instantly.";
        else if (bits < 60) entropyInterpretation.textContent = "Low Randomness: Susceptible to structural standard cloud mining systems.";
        else if (bits < 80) entropyInterpretation.textContent = "Moderate Randomness: Safe against consumer-tier targeting vectors.";
        else entropyInterpretation.textContent = "Enterprise Hardened Vector: Highly resistant to state-actor brute force.";
    }

    function computeCrackDurationString(seconds) {
        if (seconds < 1) return "Instantaneous";
        if (seconds < 60) return "Sub-minute range";
        const mins = seconds / 60;
        if (mins < 60) return `${Math.floor(mins)} minutes`;
        const hrs = mins / 60;
        if (hrs < 24) return `${Math.floor(hrs)} hours`;
        const days = hrs / 24;
        if (days < 30) return `${Math.floor(days)} days`;
        const months = days / 30;
        if (months < 12) return `${Math.floor(months)} months`;
        const years = months / 12;
        if (years < 1e6) return `${Math.floor(years)} years`;
        return "Millions of Years";
    }

    function compileMitigationDirectives(len, upper, lower, num, sym, reps, seq, common) {
        recommendationsList.innerHTML = "";
        let recs = [];
        if (len < 12) recs.push("Increase absolute parameter string target value beyond 12+ spaces.");
        if (!upper || !lower) recs.push("Mix explicit casing sets to widen character entropy options.");
        if (!num || !sym) recs.push("Inject numbers and symbols to confound systemic list cracking models.");
        if (reps) recs.push("Strip duplicated repetitive configurations to dissolve frequency analytics.");
        if (seq) recs.push("Avoid linear chronological alphabetical patterns.");
        if (common) recs.push("CRITICAL ALERT: Password resides within global public leak records!");

        if (recs.length === 0) {
            recommendationsList.innerHTML = '<p class="text-success"><i class="fa-solid fa-circle-check"></i> Zero vulnerability mitigation steps required.</p>';
        } else {
            recs.forEach(r => {
                const div = document.createElement("div");
                div.className = "rec-item";
                div.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-yellow"></i> ${r}`;
                recommendationsList.appendChild(div);
            });
        }
    }

    // --- Enterprise Vault Password Generation ---
    function executePasswordGeneration() {
        const length = parseInt(lengthSlider.value);
        const upper = document.getElementById("genUpper").checked;
        const lower = document.getElementById("genLower").checked;
        const num = document.getElementById("genNumbers").checked;
        const sym = document.getElementById("genSymbols").checked;
        const noSimilar = document.getElementById("genExcludeSimilar").checked;

        let alphaPool = "";
        if (upper) alphaPool += "ABCDEFGHJKLMNOPQRSTUVWXYZ";
        if (lower) alphaPool += "abcdefghijkmnopqrstuvwxyz";
        if (num) alphaPool += "23456789";
        if (sym) alphaPool += "!@#$%^&*()_+-=[]{}|;:,.<>?";

        if (noSimilar && alphaPool.length > 0) {
            alphaPool = alphaPool.replace(/[il1O0S5Z2]/g, "");
        }

        if (!alphaPool) {
            triggerToast("Error: Select at least one asset set.");
            return;
        }

        let generated = "";
        for (let i = 0; i < length; i++) {
            const idx = Math.floor(Math.random() * alphaPool.length);
            generated += alphaPool.charAt(idx);
        }

        genDisplay.textContent = generated;
        
        storeGeneratedPasswordInVault(generated);
    }

    // --- Local Vault Audit Logs Engine ---
    function storeGeneratedPasswordInVault(pwd) {
        let history = JSON.parse(localStorage.getItem("sm_vault_history")) || [];
        const item = {
            id: Date.now(),
            snippet: pwd.length > 10 ? pwd.substring(0, 10) + "..." : pwd,
            entropy: Math.floor(pwd.length * Math.log2(62)),
            time: new Date().toLocaleTimeString()
        };
        history.unshift(item);
        if (history.length > 5) history.pop();
        localStorage.setItem("sm_vault_history", JSON.stringify(history));
        renderHistory();
    }

    function renderHistory() {
        let history = JSON.parse(localStorage.getItem("sm_vault_history")) || [];
        if (history.length === 0) {
            historyTableBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Vault logs empty.</td></tr>';
            return;
        }
        historyTableBody.innerHTML = "";
        history.forEach(h => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${h.snippet}</td>
                <td><span class="text-purple">${h.entropy} bits</span></td>
                <td>${h.time}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="deleteHistoryRecord(${h.id})"><i class="fa-solid fa-trash"></i></button></td>
            `;
            historyTableBody.appendChild(tr);
        });
    }

    window.deleteHistoryRecord = function(id) {
        let history = JSON.parse(localStorage.getItem("sm_vault_history")) || [];
        history = history.filter(item => item.id !== id);
        localStorage.setItem("sm_vault_history", JSON.stringify(history));
        renderHistory();
        triggerToast("Log record scrubbed.");
    };

    function purgeAuditVault() {
        localStorage.removeItem("sm_vault_history");
        renderHistory();
        triggerToast("Audit history logs completely purged.");
    }

    // --- ChartJS Integration ---
    function setupChart() {
        const ctx = document.getElementById("metricsChart").getContext("2d");
        metricsChart = new Chart(ctx, {
            type: "radar",
            data: {
                labels: ["Length Vector", "Character Divergency", "Complexity Matrix"],
                datasets: [{
                    label: "Vector Analysis",
                    data: [0, 0, 0],
                    backgroundColor: "rgba(0, 242, 254, 0.2)",
                    borderColor: "#00f2fe",
                    pointBackgroundColor: "#9d4edd",
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        grid: { color: "rgba(255, 255, 255, 0.1)" },
                        angleLines: { color: "rgba(255, 255, 255, 0.1)" },
                        suggestedMin: 0,
                        suggestedMax: 100,
                        ticks: { display: false }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });
    }

    function updateChartMatrix(len, pool, score) {
        if (!metricsChart) return;
        const computedLenMetric = Math.min(100, len * 5);
        const computedDivMetric = Math.min(100, (pool / 96) * 100);
        
        metricsChart.data.datasets[0].data = [computedLenMetric, computedDivMetric, score];
        metricsChart.update();
    }

    // --- HTML2PDF Production Report Exporter System ---
    function triggerPDFExport() {
        const element = document.getElementById("dashboardPrintArea");
        triggerToast("Compiling security documentation report...");
        
        const options = {
            margin:       0.5,
            filename:     'ShieldMetrics-SecOps-Report.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, backgroundColor: "#0a0f1d" },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().set(options).from(element).save().then(() => {
            triggerToast("SecOps Document exported successfully.");
        });
    }
});
(() => {
    "use strict";

    const CATEGORY_NAMES = {
        power: "مشاكل الطاقة والتشغيل",
        display: "مشاكل الشاشة والعرض",
        performance: "مشاكل الأداء والبطء",
        temperature: "مشاكل الحرارة والتبريد",
        network: "مشاكل الشبكة والإنترنت",
        system: "مشاكل النظام والإقلاع"
    };

    const CATEGORY_ICONS = {
        power: "⚡",
        display: "🖥️",
        performance: "🚀",
        temperature: "🌡️",
        network: "🌐",
        system: "⚙️"
    };

    const SEVERITY_LABELS = {
        low: "منخفض",
        medium: "متوسط",
        high: "مرتفع"
    };

    const state = {
        category: null,
        questions: [],
        currentQuestion: 0,
        answers: {},
        facts: [],
        inferenceResult: null,
        selectedDiagnosis: null
    };

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    function escapeHTML(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function createElement(tag, className, html = "") {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        element.innerHTML = html;

        return element;
    }

    // =========================================
    // Theme
    // =========================================

    function initTheme() {
        const savedTheme = localStorage.getItem("pcExpertTheme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");
        }

        updateThemeButton();

        const themeButton = $("#themeToggle");

        if (themeButton) {
            themeButton.addEventListener("click", toggleTheme);
        }
    }

    function toggleTheme() {
        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        localStorage.setItem(
            "pcExpertTheme",
            isLight ? "light" : "dark"
        );

        updateThemeButton();
    }

    function updateThemeButton() {
        const button = $("#themeToggle");

        if (!button) return;

        const isLight = document.body.classList.contains("light-theme");

        button.textContent = isLight ? "🌙" : "☀️";
        button.setAttribute(
            "aria-label",
            isLight ? "تفعيل الوضع الداكن" : "تفعيل الوضع الفاتح"
        );
    }

    // =========================================
    // Navigation
    // =========================================

    function initNavigation() {
        $$('a[href^="#"]').forEach(link => {

            link.addEventListener("click", event => {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") {
                    return;
                }

                const target = $(targetId);

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        });
    }

    // =========================================
    // Diagnostic modal
    // =========================================

    function createDiagnosticModal() {

        if ($("#diagnosticModal")) {
            return;
        }

        const modal = createElement(
            "div",
            "diagnostic-modal",
            `
                <div class="diagnostic-modal-overlay"></div>

                <div
                    class="diagnostic-modal-dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="diagnosticTitle">

                    <button
                        class="diagnostic-close"
                        id="diagnosticClose"
                        aria-label="إغلاق">
                        ×
                    </button>

                    <div id="diagnosticContent"></div>

                </div>
            `
        );

        modal.id = "diagnosticModal";

        document.body.appendChild(modal);

        $(".diagnostic-modal-overlay", modal)
            .addEventListener("click", closeDiagnostic);

        $("#diagnosticClose", modal)
            .addEventListener("click", closeDiagnostic);

        document.addEventListener("keydown", event => {
            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {
                closeDiagnostic();
            }
        });
    }

    function openDiagnostic(category) {

        if (!window.PCQuestions[category]) {
            showToast("فئة التشخيص غير متوفرة.");
            return;
        }

        state.category = category;
        state.questions = window.PCQuestions[category];
        state.currentQuestion = 0;
        state.answers = {};
        state.facts = [];
        state.inferenceResult = null;
        state.selectedDiagnosis = null;

        createDiagnosticModal();

        const modal = $("#diagnosticModal");

        modal.classList.add("active");
        document.body.classList.add("modal-open");

        renderQuestion();
    }

    function closeDiagnostic() {
        const modal = $("#diagnosticModal");

        if (!modal) return;

        modal.classList.remove("active");
        document.body.classList.remove("modal-open");
    }

    // =========================================
    // Questions
    // =========================================

    function renderQuestion() {

        const container = $("#diagnosticContent");

        if (!container) return;

        const total = state.questions.length;
        const index = state.currentQuestion;
        const question = state.questions[index];

        if (!question) {
            finishDiagnosis();
            return;
        }

        const progress = ((index + 1) / total) * 100;

        container.innerHTML = `
            <div class="diagnostic-header">

                <div class="diagnostic-category-icon">
                    ${CATEGORY_ICONS[state.category]}
                </div>

                <div>
                    <span class="diagnostic-eyebrow">
                        جلسة التشخيص
                    </span>

                    <h2 id="diagnosticTitle">
                        ${escapeHTML(CATEGORY_NAMES[state.category])}
                    </h2>
                </div>

            </div>

            <div class="diagnostic-progress">

                <div class="diagnostic-progress-info">
                    <span>السؤال ${index + 1} من ${total}</span>
                    <span>${Math.round(progress)}%</span>
                </div>

                <div class="diagnostic-progress-track">
                    <div
                        class="diagnostic-progress-fill"
                        style="width:${progress}%">
                    </div>
                </div>

            </div>

            <div class="diagnostic-question">

                <span class="question-number">
                    السؤال ${index + 1}
                </span>

                <h3>
                    ${escapeHTML(question.text)}
                </h3>

                <p>
                    اختر الإجابة الأقرب إلى حالة جهازك.
                </p>

            </div>

            <div class="diagnostic-answers">

                <button class="answer-btn" data-answer="yes">
                    <span class="answer-icon">✓</span>
                    <span>نعم</span>
                </button>

                <button class="answer-btn" data-answer="no">
                    <span class="answer-icon">✕</span>
                    <span>لا</span>
                </button>

                <button class="answer-btn answer-unknown" data-answer="unknown">
                    <span class="answer-icon">?</span>
                    <span>لا أعرف</span>
                </button>

            </div>

            <div class="diagnostic-navigation">

                <button
                    class="btn btn-secondary"
                    id="previousQuestion"
                    ${index === 0 ? "disabled" : ""}>
                    السؤال السابق
                </button>

                <button
                    class="btn btn-secondary"
                    id="cancelDiagnosis">
                    إلغاء التشخيص
                </button>

            </div>
        `;

        $$(".answer-btn", container).forEach(button => {

            button.addEventListener("click", () => {

                const answer = button.dataset.answer;

                state.answers[question.id] = answer;

                if (index < total - 1) {
                    state.currentQuestion++;
                    renderQuestion();
                } else {
                    finishDiagnosis();
                }
            });
        });

        $("#previousQuestion", container)
            .addEventListener("click", () => {

                if (state.currentQuestion > 0) {

                    state.currentQuestion--;

                    renderQuestion();
                }
            });

        $("#cancelDiagnosis", container)
            .addEventListener("click", closeDiagnostic);
    }

    // =========================================
    // Convert answers into facts
    // =========================================

    function collectFacts() {

        const facts = new Set();

        state.questions.forEach(question => {

            const answer = state.answers[question.id];

            if (answer === "yes" && question.yesFact) {
                facts.add(question.yesFact);
            }

            if (answer === "no" && question.noFact) {
                facts.add(question.noFact);
            }

            // Unknown deliberately contributes no fact.
        });

        return Array.from(facts);
    }

    // =========================================
    // Diagnosis
    // =========================================

    function finishDiagnosis() {

        state.facts = collectFacts();

        const result = window.PCInferenceEngine.run(
            state.facts,
            state.category
        );

        state.inferenceResult = result;

        const usableDiagnoses = result.diagnoses.filter(item =>
            window.PCDiagnoses[item.diagnosis]
        );

        if (usableDiagnoses.length === 0) {
            renderInsufficientResult(result);
            return;
        }

        renderDiagnosisResult(usableDiagnoses, result);
    }

    function renderInsufficientResult(result) {

        const container = $("#diagnosticContent");

        container.innerHTML = `
            <div class="diagnostic-result">

                <div class="result-icon result-icon-warning">
                    ?
                </div>

                <span class="diagnostic-eyebrow">
                    انتهى تحليل الإجابات
                </span>

                <h2>المعلومات غير كافية لتحديد مشكلة</h2>

                <p>
                    لم يتم العثور على قواعد معرفة متطابقة بشكل كافٍ
                    لتقديم تشخيص محدد. هذا لا يعني أن الجهاز سليم،
                    بل أن الأعراض المسجلة لا تسمح باستنتاج واضح.
                </p>

                <div class="result-statistics">

                    <div>
                        <strong>${result.facts.length}</strong>
                        <span>حقيقة مسجلة</span>
                    </div>

                    <div>
                        <strong>${result.firedRules.length}</strong>
                        <span>قاعدة مفعلة</span>
                    </div>

                </div>

                <div class="result-actions">

                    <button class="btn btn-primary" id="restartDiagnosis">
                        إعادة التشخيص
                    </button>

                    <button class="btn btn-secondary" id="closeResult">
                        إغلاق
                    </button>

                </div>

            </div>
        `;

        $("#restartDiagnosis").addEventListener("click", () => {
            openDiagnostic(state.category);
        });

        $("#closeResult").addEventListener("click", closeDiagnostic);

        saveDiagnosisRecord([], result);
    }

    function renderDiagnosisResult(diagnoses, result) {

        const container = $("#diagnosticContent");

        const best = diagnoses[0];

        state.selectedDiagnosis = best.diagnosis;

        const data = window.PCDiagnoses[best.diagnosis];

        const severityClass = `severity-${data.severity}`;

        const diagnosisCards = diagnoses.map(item => {

            const diagnosisData = window.PCDiagnoses[item.diagnosis];

            if (!diagnosisData) return "";

            return `
                <article class="diagnosis-result-card">

                    <div class="diagnosis-result-top">

                        <span class="severity-badge severity-${diagnosisData.severity}">
                            مستوى الخطورة:
                            ${SEVERITY_LABELS[diagnosisData.severity] || "غير محدد"}
                        </span>

                    </div>

                    <h3>${escapeHTML(diagnosisData.title)}</h3>

                    <p>${escapeHTML(diagnosisData.description)}</p>

                    <div class="diagnosis-recommendations">

                        <h4>التوصيات</h4>

                        <ul>
                            ${diagnosisData.recommendations.map(item =>
                                `<li>${escapeHTML(item)}</li>`
                            ).join("")}
                        </ul>

                    </div>

                    ${
                        diagnosisData.cautions.length
                        ? `
                            <div class="diagnosis-cautions">

                                <h4>تنبيهات</h4>

                                <ul>
                                    ${diagnosisData.cautions.map(item =>
                                        `<li>${escapeHTML(item)}</li>`
                                    ).join("")}
                                </ul>

                            </div>
                        `
                        : ""
                    }

                </article>
            `;
        }).join("");

        container.innerHTML = `
            <div class="diagnostic-result">

                <div class="result-icon">
                    ✓
                </div>

                <span class="diagnostic-eyebrow">
                    اكتمل الاستدلال
                </span>

                <h2>نتائج تحليل الجهاز</h2>

                <p>
                    النتائج التالية استنتاجات محتملة بناءً على
                    الأعراض التي أدخلتها وقواعد المعرفة الموجودة.
                    وهي ليست فحصاً تقنياً مؤكداً.
                </p>

                <div class="result-statistics">

                    <div>
                        <strong>${result.facts.length}</strong>
                        <span>حقيقة مسجلة</span>
                    </div>

                    <div>
                        <strong>${result.firedRules.length}</strong>
                        <span>قاعدة مفعلة</span>
                    </div>

                    <div>
                        <strong>${diagnoses.length}</strong>
                        <span>استنتاج</span>
                    </div>

                </div>

                <div class="diagnosis-results-list">
                    ${diagnosisCards}
                </div>

                <div class="inference-explanation">

                    <h3>كيف وصل النظام إلى النتيجة؟</h3>

                    <p>
                        استخدم النظام آلية Forward Chaining،
                        حيث بدأ من الحقائق المستخرجة من إجاباتك
                        ثم طبق قواعد المعرفة التي تطابقت شروطها.
                    </p>

                    <div class="inference-rules">

                        ${
                            result.firedRules.length
                            ? result.firedRules.map(rule => `
                                <div class="inference-rule">

                                    <span class="rule-id">
                                        ${escapeHTML(rule.id)}
                                    </span>

                                    <p>
                                        ${escapeHTML(rule.explanation)}
                                    </p>

                                    <code>
                                        ${rule.conditions.map(escapeHTML).join(" ∧ ")}
                                        → 
                                        ${escapeHTML(rule.conclusion)}
                                    </code>

                                </div>
                            `).join("")
                            : `
                                <p>
                                    لم يتم تفعيل قواعد استدلال.
                                </p>
                            `
                        }

                    </div>

                </div>

                <div class="result-actions">

                    <button class="btn btn-primary" id="restartDiagnosis">
                        تشخيص جديد
                    </button>

                    <button class="btn btn-secondary" id="closeResult">
                        إغلاق
                    </button>

                </div>

            </div>
        `;

        $("#restartDiagnosis").addEventListener("click", () => {
            openDiagnostic(state.category);
        });

        $("#closeResult").addEventListener("click", closeDiagnostic);

        saveDiagnosisRecord(diagnoses, result);
    }

    // =========================================
    // Save diagnosis
    // =========================================

    function saveDiagnosisRecord(diagnoses, result) {

        const record = {
            category: state.category,
            categoryName: CATEGORY_NAMES[state.category],
            answers: state.answers,
            facts: state.facts,
            diagnoses: diagnoses,
            firedRules: result.firedRules,
            recommendations: diagnoses.map(item => {
                const data = window.PCDiagnoses[item.diagnosis];

                return data ? data.recommendations : [];
            })
        };

        window.PCHistory.save(record);

        renderHistory();
    }

    // =========================================
    // History
    // =========================================

    function renderHistory() {

        const container = $("#historyContainer");

        if (!container) return;

        window.PCHistory.render(container);

        bindHistoryActions();
    }

    function bindHistoryActions() {

        $$(".history-delete-btn").forEach(button => {

            button.addEventListener("click", () => {

                const id = button.dataset.id;

                if (!confirm("هل تريد حذف هذا التشخيص من السجل؟")) {
                    return;
                }

                window.PCHistory.delete(id);

                renderHistory();

                showToast("تم حذف التشخيص.");
            });
        });

        $$(".history-view-btn").forEach(button => {

            button.addEventListener("click", () => {

                const record = window.PCHistory.getById(
                    button.dataset.id
                );

                if (!record) {
                    showToast("لم يتم العثور على التشخيص.");
                    return;
                }

                showHistoryDetails(record);
            });
        });
    }

    function showHistoryDetails(record) {

        createDiagnosticModal();

        const modal = $("#diagnosticModal");
        const container = $("#diagnosticContent");

        modal.classList.add("active");
        document.body.classList.add("modal-open");

        const diagnosisList = (record.diagnoses || []).map(item => {

            const data = window.PCDiagnoses[item.diagnosis];

            return data
                ? `<li>${escapeHTML(data.title)}</li>`
                : "";
        }).join("");

        const rules = (record.firedRules || []).map(rule => `
            <li>
                <strong>${escapeHTML(rule.id)}</strong>
                —
                ${escapeHTML(rule.explanation)}
            </li>
        `).join("");

        container.innerHTML = `
            <div class="diagnostic-result">

                <span class="diagnostic-eyebrow">
                    سجل سابق
                </span>

                <h2>${escapeHTML(record.categoryName)}</h2>

                <p>
                    ${new Date(record.date).toLocaleString("ar")}
                </p>

                <h3>الاستنتاجات</h3>

                <ul>
                    ${diagnosisList || "<li>لم يسجل تشخيص محدد</li>"}
                </ul>

                <h3>القواعد المفعلة</h3>

                <ul>
                    ${rules || "<li>لا توجد قواعد مسجلة</li>"}
                </ul>

                <button class="btn btn-primary" id="closeHistoryDetails">
                    إغلاق
                </button>

            </div>
        `;

        $("#closeHistoryDetails").addEventListener(
            "click",
            closeDiagnostic
        );
    }

    function initClearHistory() {

        const button = $("#clearHistory");

        if (!button) return;

        button.addEventListener("click", () => {

            if (window.PCHistory.getAll().length === 0) {
                showToast("السجل فارغ بالفعل.");
                return;
            }

            if (!confirm("هل أنت متأكد من حذف جميع سجلات التشخيص؟")) {
                return;
            }

            window.PCHistory.clear();

            renderHistory();

            showToast("تم حذف جميع السجلات.");
        });
    }

    // =========================================
    // Diagnostic cards
    // =========================================

    function initDiagnosticCards() {

        $$("[data-category]").forEach(card => {

            card.addEventListener("click", () => {

                const category = card.dataset.category;

                openDiagnostic(category);
            });
        });
    }

    // =========================================
    // Guide
    // =========================================

    const GUIDE_ITEMS = [
        {
            title: "الكمبيوتر لا يعمل",
            category: "power",
            description: "خطوات أولية لفهم مشكلة عدم استجابة الجهاز.",
            symptoms: ["لا توجد إضاءة", "لا يعمل زر التشغيل"],
            advice: [
                "تحقق من المقبس.",
                "تحقق من كابل الطاقة.",
                "استعن بفني عند استمرار المشكلة."
            ]
        },
        {
            title: "الشاشة سوداء",
            category: "display",
            description: "أسباب محتملة لعدم ظهور الصورة.",
            symptoms: ["شاشة سوداء", "No Signal"],
            advice: [
                "تحقق من توصيل الشاشة.",
                "راجع مصدر الإدخال.",
                "جرّب كابل عرض آخر."
            ]
        },
        {
            title: "بطء الكمبيوتر",
            category: "performance",
            description: "مؤشرات تساعد على تحديد سبب البطء.",
            symptoms: ["تأخر البرامج", "بطء الإقلاع"],
            advice: [
                "راجع استهلاك RAM.",
                "تحقق من مساحة القرص.",
                "راجع برامج بدء التشغيل."
            ]
        },
        {
            title: "ارتفاع الحرارة",
            category: "temperature",
            description: "أسباب شائعة لارتفاع حرارة الجهاز.",
            symptoms: ["مراوح مرتفعة الصوت", "حرارة مرتفعة"],
            advice: [
                "حسّن التهوية.",
                "أوقف البرامج الثقيلة.",
                "اطلب تنظيفاً متخصصاً عند الحاجة."
            ]
        },
        {
            title: "انقطاع الإنترنت",
            category: "network",
            description: "التمييز بين مشكلة الجهاز ومشكلة الشبكة.",
            symptoms: ["لا يوجد إنترنت", "اتصال محدود"],
            advice: [
                "اختبر أجهزة أخرى.",
                "تحقق من الراوتر.",
                "راجع إعدادات الشبكة."
            ]
        },
        {
            title: "فشل إقلاع النظام",
            category: "system",
            description: "مؤشرات أولية لمشكلة بدء تشغيل النظام.",
            symptoms: ["شاشة زرقاء", "تعذر الإقلاع"],
            advice: [
                "سجل رسالة الخطأ.",
                "جرّب أدوات الاسترداد.",
                "لا تهيئ القرص قبل حفظ البيانات."
            ]
        }
    ];

    function renderGuide(items) {

        const container = $("#guideContainer");

        if (!container) return;

        if (items.length === 0) {

            container.innerHTML = `
                <div class="guide-empty">
                    لا توجد نتائج مطابقة لبحثك.
                </div>
            `;

            return;
        }

        container.innerHTML = items.map(item => `
            <article class="guide-card">

                <div class="guide-card-icon">
                    ${CATEGORY_ICONS[item.category]}
                </div>

                <h3>${escapeHTML(item.title)}</h3>

                <p>${escapeHTML(item.description)}</p>

                <h4>الأعراض</h4>

                <ul>
                    ${item.symptoms.map(symptom =>
                        `<li>${escapeHTML(symptom)}</li>`
                    ).join("")}
                </ul>

                <h4>إرشادات أولية</h4>

                <ul>
                    ${item.advice.map(advice =>
                        `<li>${escapeHTML(advice)}</li>`
                    ).join("")}
                </ul>

                <button
                    class="btn btn-primary guide-diagnose"
                    data-category="${item.category}">
                    ابدأ التشخيص
                </button>

            </article>
        `).join("");

        $$(".guide-diagnose", container).forEach(button => {

            button.addEventListener("click", () => {
                openDiagnostic(button.dataset.category);
            });
        });
    }

    function initGuide() {

        renderGuide(GUIDE_ITEMS);

        const search = $("#guideSearch");

        if (!search) return;

        search.addEventListener("input", () => {

            const term = search.value.trim().toLowerCase();

            const filtered = GUIDE_ITEMS.filter(item => {

                const searchable = [
                    item.title,
                    item.description,
                    ...item.symptoms,
                    ...item.advice
                ].join(" ").toLowerCase();

                return searchable.includes(term);
            });

            renderGuide(filtered);
        });
    }

    // =========================================
    // Toast
    // =========================================

    function showToast(message) {

        let toast = $("#pcExpertToast");

        if (!toast) {

            toast = createElement("div", "pc-expert-toast");

            toast.id = "pcExpertToast";

            document.body.appendChild(toast);
        }

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toast.hideTimeout);

        toast.hideTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    // =========================================
    // Initialize
    // =========================================

    function init() {

        initTheme();
        initNavigation();

        createDiagnosticModal();

        initDiagnosticCards();
        initGuide();

        renderHistory();
        initClearHistory();

        console.log("PC Expert initialized successfully.");
    }

    document.addEventListener("DOMContentLoaded", init);

})();
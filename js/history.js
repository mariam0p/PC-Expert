window.PCHistory = {

    STORAGE_KEY: "pcExpertHistory",

    getAll: function () {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error("تعذر قراءة سجل التشخيص:", error);
            return [];
        }
    },

    save: function (record) {
        const history = this.getAll();

        const newRecord = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            ...record
        };

        history.unshift(newRecord);

        const limitedHistory = history.slice(0, 100);

        try {
            localStorage.setItem(
                this.STORAGE_KEY,
                JSON.stringify(limitedHistory)
            );
        } catch (error) {
            console.error("تعذر حفظ التشخيص:", error);
        }

        return newRecord;
    },

    delete: function (id) {
        const history = this.getAll().filter(
            record => record.id !== id
        );

        localStorage.setItem(
            this.STORAGE_KEY,
            JSON.stringify(history)
        );

        return history;
    },

    clear: function () {
        localStorage.removeItem(this.STORAGE_KEY);
    },

    getById: function (id) {
        return this.getAll().find(
            record => record.id === id
        ) || null;
    },

    render: function (container) {

        if (!container) {
            return;
        }

        const history = this.getAll();

        if (history.length === 0) {
            container.innerHTML = `
                <div class="history-empty">
                    <div class="empty-icon">📋</div>
                    <h3>لا يوجد سجل تشخيصات</h3>
                    <p>التشخيصات التي تقوم بها ستظهر هنا.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = history.map(record => {

            const diagnosisNames = (record.diagnoses || [])
                .map(item => {
                    const data = window.PCDiagnoses[item.diagnosis];
                    return data ? data.title : item.diagnosis;
                });

            const date = new Date(record.date).toLocaleString("ar");

            return `
                <article class="history-card">

                    <div class="history-card-content">

                        <span class="history-date">
                            ${date}
                        </span>

                        <h3>
                            ${this.escapeHTML(record.categoryName || record.category)}
                        </h3>

                        <p>
                            ${
                                diagnosisNames.length
                                    ? diagnosisNames.map(name => this.escapeHTML(name)).join("، ")
                                    : "لم يتم الوصول إلى تشخيص محدد"
                            }
                        </p>

                    </div>

                    <div class="history-actions">

                        <button
                            class="btn btn-secondary history-view-btn"
                            data-id="${record.id}">
                            التفاصيل
                        </button>

                        <button
                            class="btn btn-danger history-delete-btn"
                            data-id="${record.id}">
                            حذف
                        </button>

                    </div>

                </article>
            `;
        }).join("");
    },

    escapeHTML: function (value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
};
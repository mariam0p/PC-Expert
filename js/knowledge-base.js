window.PCKnowledgeBase = [

    // =========================
    // Power Diagnosis
    // =========================

    {
        id: "PWR001",
        category: "power",
        conditions: ["computer_no_power", "no_lights_no_sound"],
        conclusion: "possible_power_supply_issue",
        diagnosis: "power_supply_problem",
        explanation: "الجهاز لا يستجيب ولا تظهر أي مؤشرات للطاقة."
    },

    {
        id: "PWR002",
        category: "power",
        conditions: ["computer_no_power", "power_cable_not_checked"],
        conclusion: "check_power_connection",
        diagnosis: "power_connection_problem",
        explanation: "لم يتم التأكد من سلامة توصيل الكهرباء."
    },

    {
        id: "PWR003",
        category: "power",
        conditions: ["computer_no_power", "no_motherboard_standby_light"],
        conclusion: "possible_power_delivery_failure",
        diagnosis: "power_delivery_problem",
        explanation: "غياب مؤشر الطاقة قد يدل على مشكلة في وصول الكهرباء."
    },

    {
        id: "PWR004",
        category: "power",
        conditions: ["fans_running_no_boot", "some_power_indication"],
        conclusion: "computer_receives_power",
        diagnosis: "startup_hardware_problem",
        explanation: "الجهاز يحصل على الطاقة لكنه لا يكمل الإقلاع."
    },

    {
        id: "PWR005",
        category: "power",
        conditions: ["computer_no_power", "power_outage_before_problem"],
        conclusion: "possible_power_event_damage",
        diagnosis: "power_event_problem",
        explanation: "ظهرت المشكلة بعد انقطاع الكهرباء."
    },

    {
        id: "PWR006",
        category: "power",
        conditions: ["computer_no_power", "power_cable_checked"],
        conclusion: "external_power_checked",
        diagnosis: "internal_power_problem",
        explanation: "تم التأكد من الكابل، وقد تكون المشكلة داخل الجهاز."
    },

    // =========================
    // Display Diagnosis
    // =========================

    {
        id: "DSP001",
        category: "display",
        conditions: ["black_screen", "monitor_no_signal"],
        conclusion: "display_signal_missing",
        diagnosis: "display_signal_problem",
        explanation: "الشاشة لا تستقبل إشارة عرض."
    },

    {
        id: "DSP002",
        category: "display",
        conditions: ["black_screen", "system_running_no_image"],
        conclusion: "computer_running_without_display",
        diagnosis: "display_output_problem",
        explanation: "النظام يعمل لكن الصورة لا تظهر."
    },

    {
        id: "DSP003",
        category: "display",
        conditions: ["display_signal_missing", "display_cable_not_tested"],
        conclusion: "cable_test_recommended",
        diagnosis: "display_cable_problem",
        explanation: "لم يتم اختبار كابل الشاشة."
    },

    {
        id: "DSP004",
        category: "display",
        conditions: ["display_cable_sensitive"],
        conclusion: "possible_loose_display_connection",
        diagnosis: "loose_display_connection",
        explanation: "تغير العرض عند تحريك الكابل قد يشير إلى اتصال غير ثابت."
    },

    {
        id: "DSP005",
        category: "display",
        conditions: ["black_screen", "external_monitor_used"],
        conclusion: "external_display_configuration_possible",
        diagnosis: "external_display_configuration",
        explanation: "قد تكون المشكلة مرتبطة بإعدادات إخراج العرض."
    },

    {
        id: "DSP006",
        category: "display",
        conditions: ["display_signal_missing", "display_cable_tested"],
        conclusion: "possible_display_device_issue",
        diagnosis: "display_device_problem",
        explanation: "تم اختبار الكابل وما زالت الإشارة غير متوفرة."
    },

    // =========================
    // Performance Diagnosis
    // =========================

    {
        id: "PER001",
        category: "performance",
        conditions: ["general_slowdown", "high_ram_usage"],
        conclusion: "memory_pressure",
        diagnosis: "ram_pressure_problem",
        explanation: "البطء العام مع استهلاك RAM مرتفع يشير إلى ضغط على الذاكرة."
    },

    {
        id: "PER002",
        category: "performance",
        conditions: ["general_slowdown", "disk_nearly_full"],
        conclusion: "storage_space_pressure",
        diagnosis: "low_disk_space",
        explanation: "المساحة المتاحة على القرص منخفضة."
    },

    {
        id: "PER003",
        category: "performance",
        conditions: ["slow_with_many_apps", "high_ram_usage"],
        conclusion: "multitasking_memory_pressure",
        diagnosis: "ram_pressure_problem",
        explanation: "يزداد البطء عند تشغيل عدة برامج مع ارتفاع استهلاك الذاكرة."
    },

    {
        id: "PER004",
        category: "performance",
        conditions: ["slow_after_install"],
        conclusion: "recent_software_related",
        diagnosis: "recent_software_problem",
        explanation: "بدأ البطء بعد تثبيت برنامج جديد."
    },

    {
        id: "PER005",
        category: "performance",
        conditions: ["slow_boot", "disk_nearly_full"],
        conclusion: "startup_storage_pressure",
        diagnosis: "low_disk_space",
        explanation: "بطء الإقلاع مع امتلاء القرص قد يرتبط بقلة مساحة التخزين."
    },

    {
        id: "PER006",
        category: "performance",
        conditions: ["general_slowdown", "normal_ram_usage", "disk_has_free_space"],
        conclusion: "performance_cause_uncertain",
        diagnosis: "general_performance_problem",
        explanation: "البطء موجود لكن المؤشرات الأساسية لا تحدد سبباً واحداً."
    },

    // =========================
    // Temperature Diagnosis
    // =========================

    {
        id: "TMP001",
        category: "temperature",
        conditions: ["high_temperature", "fans_loud"],
        conclusion: "cooling_system_under_stress",
        diagnosis: "cooling_problem",
        explanation: "ارتفاع الحرارة مع صوت المراوح قد يشير إلى ضغط على نظام التبريد."
    },

    {
        id: "TMP002",
        category: "temperature",
        conditions: ["high_temperature", "vents_blocked"],
        conclusion: "airflow_restricted",
        diagnosis: "blocked_ventilation",
        explanation: "انسداد فتحات التهوية قد يعيق خروج الهواء الساخن."
    },

    {
        id: "TMP003",
        category: "temperature",
        conditions: ["high_temperature", "shutdown_under_load"],
        conclusion: "thermal_shutdown_possible",
        diagnosis: "overheating_shutdown",
        explanation: "إطفاء الجهاز تحت الضغط مع ارتفاع الحرارة قد يكون حماية حرارية."
    },

    {
        id: "TMP004",
        category: "temperature",
        conditions: ["heat_during_gaming", "fans_loud"],
        conclusion: "load_related_heat",
        diagnosis: "gaming_overheating",
        explanation: "الحرارة ترتفع أثناء الألعاب مع عمل المراوح بصوت مرتفع."
    },

    {
        id: "TMP005",
        category: "temperature",
        conditions: ["high_temperature", "poor_airflow_surface"],
        conclusion: "restricted_external_airflow",
        diagnosis: "poor_airflow",
        explanation: "سطح وضع الجهاز قد يمنع تدفق الهواء بصورة مناسبة."
    },

    {
        id: "TMP006",
        category: "temperature",
        conditions: ["high_temperature", "vents_clear", "fans_normal"],
        conclusion: "internal_cooling_issue_possible",
        diagnosis: "internal_cooling_problem",
        explanation: "الحرارة مرتفعة رغم أن فتحات التهوية غير مسدودة وصوت المراوح طبيعي."
    },

    // =========================
    // Network Diagnosis
    // =========================

    {
        id: "NET001",
        category: "network",
        conditions: ["no_internet", "other_devices_connected"],
        conclusion: "computer_specific_network_problem",
        diagnosis: "computer_network_issue",
        explanation: "الأجهزة الأخرى تعمل على الشبكة، مما يرجح أن المشكلة خاصة بالكمبيوتر."
    },

    {
        id: "NET002",
        category: "network",
        conditions: ["no_internet", "other_devices_disconnected"],
        conclusion: "network_router_or_service_problem",
        diagnosis: "router_or_isp_problem",
        explanation: "انقطاع الاتصال عن عدة أجهزة قد يشير إلى مشكلة بالراوتر أو مزود الخدمة."
    },

    {
        id: "NET003",
        category: "network",
        conditions: ["limited_connection", "other_devices_connected"],
        conclusion: "local_network_configuration_problem",
        diagnosis: "network_configuration_problem",
        explanation: "الاتصال محدود رغم عمل الأجهزة الأخرى."
    },

    {
        id: "NET004",
        category: "network",
        conditions: ["wifi_only_problem"],
        conclusion: "wireless_adapter_or_configuration",
        diagnosis: "wifi_adapter_problem",
        explanation: "الاتصال عبر الكابل يعمل بينما Wi-Fi لا يعمل."
    },

    {
        id: "NET005",
        category: "network",
        conditions: ["network_settings_changed", "no_internet"],
        conclusion: "recent_network_configuration_cause",
        diagnosis: "network_configuration_problem",
        explanation: "ظهرت المشكلة بعد تغيير إعدادات الشبكة."
    },

    {
        id: "NET006",
        category: "network",
        conditions: ["wifi_network_not_visible"],
        conclusion: "wireless_detection_problem",
        diagnosis: "wifi_detection_problem",
        explanation: "الشبكة اللاسلكية غير ظاهرة ضمن الشبكات المتاحة."
    },

    // =========================
    // System Diagnosis
    // =========================

    {
        id: "SYS001",
        category: "system",
        conditions: ["boot_failure", "blue_screen_error"],
        conclusion: "system_boot_error",
        diagnosis: "boot_system_error",
        explanation: "فشل الإقلاع مع ظهور شاشة زرقاء."
    },

    {
        id: "SYS002",
        category: "system",
        conditions: ["problem_after_update", "boot_failure"],
        conclusion: "update_related_boot_problem",
        diagnosis: "update_boot_problem",
        explanation: "فشل الإقلاع بعد تحديث النظام."
    },

    {
        id: "SYS003",
        category: "system",
        conditions: ["unexpected_restart", "high_temperature"],
        conclusion: "restart_due_to_heat_possible",
        diagnosis: "thermal_restart",
        explanation: "إعادة التشغيل المفاجئة مع ارتفاع الحرارة قد ترتبط بالحماية الحرارية."
    },

    {
        id: "SYS004",
        category: "system",
        conditions: ["os_not_found"],
        conclusion: "boot_device_or_os_detection_problem",
        diagnosis: "boot_device_problem",
        explanation: "الجهاز لا يعثر على نظام التشغيل."
    },

    {
        id: "SYS005",
        category: "system",
        conditions: ["boot_failure", "safe_mode_accessible"],
        conclusion: "normal_boot_path_problem",
        diagnosis: "normal_boot_problem",
        explanation: "إمكانية الدخول للوضع الآمن تشير إلى أن مسار الإقلاع العادي قد يواجه مشكلة."
    },

    {
        id: "SYS006",
        category: "system",
        conditions: ["boot_failure", "safe_mode_not_accessible"],
        conclusion: "serious_boot_problem_possible",
        diagnosis: "serious_boot_problem",
        explanation: "فشل الإقلاع وعدم الوصول للوضع الآمن يستدعي فحصاً أوسع."
    },

    // =========================
    // Additional rules
    // =========================

    {
        id: "GEN001",
        category: "power",
        conditions: ["computer_no_power", "some_power_indication"],
        conclusion: "partial_power_response",
        diagnosis: "partial_power_problem",
        explanation: "توجد مؤشرات طاقة لكن الجهاز لا يعمل بصورة طبيعية."
    },

    {
        id: "GEN002",
        category: "display",
        conditions: ["black_screen", "monitor_signal_present"],
        conclusion: "signal_received_but_no_visible_image",
        diagnosis: "screen_image_problem",
        explanation: "الشاشة تستقبل إشارة لكن الصورة غير ظاهرة."
    },

    {
        id: "GEN003",
        category: "performance",
        conditions: ["general_slowdown", "slow_boot"],
        conclusion: "startup_and_general_performance_issue",
        diagnosis: "general_performance_problem",
        explanation: "البطء يشمل الإقلاع والاستخدام العام."
    },

    {
        id: "GEN004",
        category: "temperature",
        conditions: ["high_temperature", "shutdown_under_load", "vents_blocked"],
        conclusion: "overheating_risk_high",
        diagnosis: "overheating_shutdown",
        explanation: "اجتمعت عدة مؤشرات على مشكلة تبريد تستدعي إيقاف الضغط على الجهاز."
    },

    {
        id: "GEN005",
        category: "network",
        conditions: ["no_internet", "wifi_network_visible"],
        conclusion: "wifi_connection_or_authentication_problem",
        diagnosis: "wifi_connection_problem",
        explanation: "الشبكة ظاهرة لكن الاتصال بالإنترنت غير متاح."
    },

    {
        id: "GEN006",
        category: "system",
        conditions: ["unexpected_restart", "problem_after_update"],
        conclusion: "update_related_instability",
        diagnosis: "system_update_instability",
        explanation: "عدم استقرار النظام ظهر بعد تحديث."
    }
];
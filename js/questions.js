window.PCQuestions = {
    power: [
        {
            id: "p1",
            text: "هل الكمبيوتر لا يعمل نهائياً عند الضغط على زر التشغيل؟",
            yesFact: "computer_no_power",
            noFact: "computer_has_power"
        },
        {
            id: "p2",
            text: "هل لا توجد أي إضاءة أو صوت من الجهاز؟",
            yesFact: "no_lights_no_sound",
            noFact: "some_power_indication"
        },
        {
            id: "p3",
            text: "هل تسمع صوت المراوح لكن الجهاز لا يقلع؟",
            yesFact: "fans_running_no_boot",
            noFact: "fans_not_running"
        },
        {
            id: "p4",
            text: "هل المشكلة بدأت بعد انقطاع الكهرباء؟",
            yesFact: "power_outage_before_problem",
            noFact: "no_recent_power_outage"
        },
        {
            id: "p5",
            text: "هل جربت التأكد من توصيل كابل الكهرباء؟",
            yesFact: "power_cable_checked",
            noFact: "power_cable_not_checked"
        },
        {
            id: "p6",
            text: "هل يوجد ضوء على اللوحة الأم عند توصيل الكهرباء؟",
            yesFact: "motherboard_standby_light",
            noFact: "no_motherboard_standby_light"
        }
    ],

    display: [
        {
            id: "d1",
            text: "هل الكمبيوتر يعمل لكن الشاشة سوداء؟",
            yesFact: "black_screen",
            noFact: "screen_not_black"
        },
        {
            id: "d2",
            text: "هل تظهر رسالة No Signal على الشاشة؟",
            yesFact: "monitor_no_signal",
            noFact: "monitor_signal_present"
        },
        {
            id: "d3",
            text: "هل تسمع صوت بدء تشغيل النظام رغم عدم ظهور الصورة؟",
            yesFact: "system_running_no_image",
            noFact: "system_not_confirmed_running"
        },
        {
            id: "d4",
            text: "هل جربت كابل شاشة آخر؟",
            yesFact: "display_cable_tested",
            noFact: "display_cable_not_tested"
        },
        {
            id: "d5",
            text: "هل المشكلة تظهر بعد تحريك كابل الشاشة؟",
            yesFact: "display_cable_sensitive",
            noFact: "display_cable_not_sensitive"
        },
        {
            id: "d6",
            text: "هل تستخدم شاشة خارجية مع جهاز محمول؟",
            yesFact: "external_monitor_used",
            noFact: "external_monitor_not_used"
        }
    ],

    performance: [
        {
            id: "f1",
            text: "هل الكمبيوتر بطيء حتى عند فتح البرامج البسيطة؟",
            yesFact: "general_slowdown",
            noFact: "no_general_slowdown"
        },
        {
            id: "f2",
            text: "هل يزداد البطء عند فتح عدة برامج؟",
            yesFact: "slow_with_many_apps",
            noFact: "not_slow_with_many_apps"
        },
        {
            id: "f3",
            text: "هل استخدام الذاكرة RAM مرتفع؟",
            yesFact: "high_ram_usage",
            noFact: "normal_ram_usage"
        },
        {
            id: "f4",
            text: "هل مساحة القرص شبه ممتلئة؟",
            yesFact: "disk_nearly_full",
            noFact: "disk_has_free_space"
        },
        {
            id: "f5",
            text: "هل بدأ البطء بعد تثبيت برنامج جديد؟",
            yesFact: "slow_after_install",
            noFact: "slow_not_after_install"
        },
        {
            id: "f6",
            text: "هل يستغرق الإقلاع وقتاً طويلاً؟",
            yesFact: "slow_boot",
            noFact: "normal_boot"
        }
    ],

    temperature: [
        {
            id: "t1",
            text: "هل ترتفع حرارة الكمبيوتر بشكل ملحوظ؟",
            yesFact: "high_temperature",
            noFact: "normal_temperature"
        },
        {
            id: "t2",
            text: "هل صوت المراوح مرتفع باستمرار؟",
            yesFact: "fans_loud",
            noFact: "fans_normal"
        },
        {
            id: "t3",
            text: "هل يطفئ الجهاز نفسه أثناء الاستخدام؟",
            yesFact: "shutdown_under_load",
            noFact: "no_shutdown_under_load"
        },
        {
            id: "t4",
            text: "هل فتحات التهوية مسدودة أو مليئة بالغبار؟",
            yesFact: "vents_blocked",
            noFact: "vents_clear"
        },
        {
            id: "t5",
            text: "هل ترتفع الحرارة أثناء تشغيل الألعاب؟",
            yesFact: "heat_during_gaming",
            noFact: "no_heat_during_gaming"
        },
        {
            id: "t6",
            text: "هل الجهاز موضوع على سطح يمنع التهوية؟",
            yesFact: "poor_airflow_surface",
            noFact: "good_airflow_surface"
        }
    ],

    network: [
        {
            id: "n1",
            text: "هل الكمبيوتر لا يستطيع الاتصال بالإنترنت؟",
            yesFact: "no_internet",
            noFact: "internet_available"
        },
        {
            id: "n2",
            text: "هل الأجهزة الأخرى تتصل بالإنترنت عبر نفس الشبكة؟",
            yesFact: "other_devices_connected",
            noFact: "other_devices_disconnected"
        },
        {
            id: "n3",
            text: "هل تظهر علامة اتصال محدود أو No Internet؟",
            yesFact: "limited_connection",
            noFact: "no_limited_connection"
        },
        {
            id: "n4",
            text: "هل الاتصال يعمل عبر كابل الشبكة ولا يعمل عبر Wi-Fi؟",
            yesFact: "wifi_only_problem",
            noFact: "not_wifi_only_problem"
        },
        {
            id: "n5",
            text: "هل بدأت المشكلة بعد تغيير إعدادات الشبكة؟",
            yesFact: "network_settings_changed",
            noFact: "network_settings_unchanged"
        },
        {
            id: "n6",
            text: "هل تظهر الشبكة ضمن قائمة الشبكات المتاحة؟",
            yesFact: "wifi_network_visible",
            noFact: "wifi_network_not_visible"
        }
    ],

    system: [
        {
            id: "s1",
            text: "هل يتوقف النظام أثناء الإقلاع؟",
            yesFact: "boot_failure",
            noFact: "boot_success"
        },
        {
            id: "s2",
            text: "هل تظهر شاشة زرقاء أو رسالة خطأ؟",
            yesFact: "blue_screen_error",
            noFact: "no_blue_screen"
        },
        {
            id: "s3",
            text: "هل بدأت المشكلة بعد تحديث النظام؟",
            yesFact: "problem_after_update",
            noFact: "problem_not_after_update"
        },
        {
            id: "s4",
            text: "هل الجهاز يعيد التشغيل بشكل مفاجئ؟",
            yesFact: "unexpected_restart",
            noFact: "no_unexpected_restart"
        },
        {
            id: "s5",
            text: "هل تظهر رسالة تفيد بعدم العثور على نظام التشغيل؟",
            yesFact: "os_not_found",
            noFact: "os_found"
        },
        {
            id: "s6",
            text: "هل تستطيع الدخول إلى الوضع الآمن Safe Mode؟",
            yesFact: "safe_mode_accessible",
            noFact: "safe_mode_not_accessible"
        }
    ]
};
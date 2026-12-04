// ─── KisanAlert 360° – UI Translation Strings ───────────────────
// Supports: English | Hindi | Odia

export type Language = 'English' | 'Hindi' | 'Odia';

export type Translations = {
  // Brand & Sidebar
  brand_subtitle: string;
  nav_dashboard: string;
  nav_digital_twin: string;
  nav_ai_insights: string;
  nav_disease: string;
  nav_voice: string;
  nav_community: string;
  nav_weather: string;
  nav_water: string;
  nav_impact: string;
  nav_notifications: string;
  nav_profile: string;
  nav_schemes: string;
  nav_reports: string;
  nav_settings: string;
  nav_core: string;
  nav_operations: string;
  nav_portal: string;
  sidebar_stream_label: string;
  sidebar_reset_title: string;
  sidebar_sign_out: string;
  // Header
  hdr_search_placeholder: string;
  hdr_live_stream: string;
  hdr_resume_stream: string;
  hdr_alerts_title: string;
  hdr_no_warnings: string;
  hdr_enter_alerts: string;
  hdr_signed_in_as: string;
  hdr_account_settings: string;
  hdr_light_mode: string;
  hdr_dark_mode: string;
  // Dashboard
  dash_title: string;
  dash_subtitle: string;
  dash_twin_active: string;
  dash_crop_stage: string;
  dash_soil_health: string;
  dash_next_run: string;
  dash_vitality_score: string;
  dash_excel_growth: string;
  dash_resource_deficit: string;
  dash_gemini_advisory: string;
  dash_confidence: string;
  dash_risk_level: string;
  dash_apply_action: string;
  dash_report_outcome: string;
  dash_telemetry_section: string;
  dash_receiving_stream: string;
  dash_soil_moisture: string;
  dash_temperature: string;
  dash_humidity: string;
  dash_solar_light: string;
  dash_health: string;
  dash_nitrogen: string;
  dash_water_level: string;
  dash_rain_prob: string;
  dash_wind_speed: string;
  dash_air_quality: string;
  dash_ai_advisory: string;
  dash_crop_intel: string;
  dash_realtime_pred: string;
  dash_disease_risk: string;
  dash_diagnose_leaf: string;
  dash_yield_pred: string;
  dash_view_yield: string;
  dash_water_saved: string;
  dash_open_budget: string;
  dash_electricity: string;
  dash_analytics: string;
  dash_carbon: string;
  dash_eco_report: string;
  dash_ai_conf: string;
  dash_ml_arch: string;
  dash_twin_sandbox: string;
  dash_active_sim: string;
  dash_enter_twin: string;
  dash_quick_commands: string;
  dash_cmd_upload: string;
  dash_cmd_voice: string;
  dash_cmd_water: string;
  dash_cmd_map: string;
  dash_cmd_report: string;
  dash_cmd_export: string;
  dash_cmd_register: string;
  dash_cmd_alerts: string;
  dash_analytics_panel: string;
  dash_charts_title: string;
  dash_regional_alerts: string;
  dash_access_intel: string;
  dash_radius_map: string;
  dash_maximize_map: string;
  dash_timeline: string;
  dash_notif_center: string;
  dash_review_alerts: string;
  dash_yield: string;
  // Voice
  voice_title: string;
  voice_subtitle: string;
  voice_listening: string;
  voice_processing: string;
  voice_click_mic: string;
  voice_presets: string;
  voice_farmer: string;
  voice_ai_response: string;
  voice_placeholder: string;
  voice_status: string;
  voice_mode_suffix: string;
  voice_context_title: string;
  voice_live_badge: string;
  voice_demo_badge: string;
  // Disease
  disease_title: string;
  disease_subtitle: string;
  disease_upload: string;
  disease_browse: string;
  disease_presets: string;
  disease_download: string;
  disease_speak: string;
  disease_criteria: string;
  disease_awaiting: string;
  disease_new_analysis: string;
  disease_escalate_kvk: string;
  // Water Planner
  water_title: string;
  water_subtitle: string;
  water_inputs: string;
  water_crop: string;
  water_size: string;
  water_pool: string;
  water_rain: string;
  water_generate: string;
  water_plan_title: string;
  water_conserved: string;
  water_elec_conserved: string;
  water_daily_chart: string;
  // Community
  comm_title: string;
  comm_subtitle: string;
  comm_all: string;
  comm_high: string;
  comm_report_btn: string;
  comm_investigator: string;
  comm_stats: string;
  // Digital Twin
  twin_title: string;
  twin_subtitle: string;
  twin_timeline: string;
  twin_training: string;
  twin_horizon: string;
  // Insights
  insights_title: string;
  insights_subtitle: string;
  insights_recalc: string;
  // Settings
  settings_title: string;
  settings_subtitle: string;
  settings_language: string;
  settings_dark_mode: string;
  settings_iot_interval: string;
  settings_voice_vol: string;
  settings_alerts: string;
  settings_reset: string;
  settings_save: string;
  // Profile
  profile_title: string;
  profile_subtitle: string;
  profile_name: string;
  profile_phone: string;
  profile_crop: string;
  profile_farm_size: string;
  profile_location: string;
  profile_save: string;
  // Notifications
  notif_title: string;
  notif_subtitle: string;
  notif_archive: string;
  notif_empty: string;
  // Weather
  weather_title: string;
  weather_subtitle: string;
  weather_search: string;
  weather_search_btn: string;
  weather_5day: string;
  // Schemes
  schemes_title: string;
  schemes_subtitle: string;
  schemes_search: string;
  schemes_apply: string;
  schemes_eligibility: string;
  schemes_official_note: string;
  schemes_open_portal: string;
  // Reports
  reports_title: string;
  reports_subtitle: string;
  reports_generate: string;
  reports_download: string;
  // Impact
  impact_title: string;
  impact_subtitle: string;
  // Common
  btn_back: string;
  btn_save: string;
  btn_cancel: string;
  btn_refresh: string;
  lbl_status: string;
  lbl_live: string;
  lbl_optimal: string;
  lbl_warning: string;
};

const en: Translations = {
  brand_subtitle: "Your Farm's Command Center",
  nav_dashboard: 'Dashboard',
  nav_digital_twin: 'Digital Twin',
  nav_ai_insights: 'AI Insights',
  nav_disease: 'Disease Detection',
  nav_voice: 'Voice Assistant',
  nav_community: 'Community Intelligence',
  nav_weather: 'Weather',
  nav_water: 'Water Budget Planner',
  nav_impact: 'Impact Analytics',
  nav_notifications: 'Notifications',
  nav_profile: 'Farmer Profile',
  nav_schemes: 'Government Schemes',
  nav_reports: 'Reports',
  nav_settings: 'Settings',
  nav_core: 'Core System',
  nav_operations: 'Operations',
  nav_portal: 'Farmer Portal',
  sidebar_stream_label: 'Simulated IoT Stream',
  sidebar_reset_title: 'Reset Simulation Data',
  sidebar_sign_out: 'Sign Out',
  hdr_search_placeholder: 'Search farm metrics, AI insights, schemes...',
  hdr_live_stream: 'Live Streaming',
  hdr_resume_stream: 'Resume stream',
  hdr_alerts_title: 'Live System Alerts',
  hdr_no_warnings: 'No recent warnings',
  hdr_enter_alerts: 'Enter Notifications Command Center',
  hdr_signed_in_as: 'Signed in as',
  hdr_account_settings: 'Account Settings',
  hdr_light_mode: 'Switch to Light Mode',
  hdr_dark_mode: 'Switch to Dark Mode',
  dash_title: 'Farm Command Center',
  dash_subtitle: "Your farm's real-time digital twin overview",
  dash_twin_active: 'AI Digital Twin Active',
  dash_crop_stage: 'Crop Stage',
  dash_soil_health: 'Soil Health',
  dash_next_run: 'Next Run',
  dash_vitality_score: 'Farm Vitality Score',
  dash_excel_growth: '✓ Optimal Growth State',
  dash_resource_deficit: '⚠ Resource Deficit Detected',
  dash_gemini_advisory: 'Gemini Daily Advisory',
  dash_confidence: 'Confidence',
  dash_risk_level: 'Risk Level',
  dash_apply_action: 'Apply Recommended Action',
  dash_report_outcome: 'Log Outcome (Twin Learns)',
  dash_telemetry_section: 'Live Telemetry Diagnostics (Simulated)',
  dash_receiving_stream: 'Receiving telemetry stream',
  dash_soil_moisture: 'Moisture',
  dash_temperature: 'Temperature',
  dash_humidity: 'Humidity',
  dash_solar_light: 'Solar Light',
  dash_health: 'Health Score',
  dash_nitrogen: 'Nitrogen (N)',
  dash_water_level: 'Tank Level',
  dash_rain_prob: 'Rain Prob',
  dash_wind_speed: 'Wind Speed',
  dash_air_quality: 'Air Quality',
  dash_ai_advisory: 'AI Advisory',
  dash_crop_intel: 'Gemini Crop Intelligence',
  dash_realtime_pred: 'Real-time prediction',
  dash_disease_risk: 'Disease Risk',
  dash_diagnose_leaf: 'Diagnose Leaf',
  dash_yield_pred: 'Yield Prediction',
  dash_view_yield: 'View Yield',
  dash_water_saved: 'Water Saving',
  dash_open_budget: 'Open Budget',
  dash_electricity: 'Electricity Saving',
  dash_analytics: 'Analytics',
  dash_carbon: 'Carbon Reduction',
  dash_eco_report: 'Eco Report',
  dash_ai_conf: 'AI Confidence',
  dash_ml_arch: 'ML Architecture',
  dash_twin_sandbox: 'Digital Twin Sandbox',
  dash_active_sim: 'Active Simulation',
  dash_enter_twin: 'Enter Complete Digital Twin Page',
  dash_quick_commands: 'Quick Commands Shortcuts',
  dash_cmd_upload: 'Upload Crop Image',
  dash_cmd_voice: 'Talk to AI Assistant',
  dash_cmd_water: 'Open Water Planner',
  dash_cmd_map: 'Community Map',
  dash_cmd_report: 'Generate AI Report',
  dash_cmd_export: 'Export Analytics',
  dash_cmd_register: 'Register New Farm',
  dash_cmd_alerts: 'View Notifications',
  dash_analytics_panel: 'Interactive Analytics Panel',
  dash_charts_title: 'Farm Performance & Diagnostic Charts',
  dash_regional_alerts: 'Regional Alert Updates',
  dash_access_intel: 'Access Community Intel Feed',
  dash_radius_map: 'Active Alert Radius Map',
  dash_maximize_map: 'Maximize Map Grid',
  dash_timeline: 'Farm Activity Timeline',
  dash_notif_center: 'Active Notification Center',
  dash_review_alerts: 'Review All System Alerts',
  dash_yield: 'Yield Improvement',
  voice_title: 'Multilingual Voice AI Assistant',
  voice_subtitle: 'Ask farming queries and receive voice suggestions. Supported: English, Hindi, and Odia.',
  voice_listening: 'Listening to speech...',
  voice_processing: 'Processing AI advisory...',
  voice_click_mic: 'Click microphone to speak or try a sample query below',
  voice_presets: 'Quick Farming Queries',
  voice_farmer: 'Farmer',
  voice_ai_response: 'Kisan AI Response',
  voice_placeholder: 'Ask about fertilizer, pests, rainfall, or schemes...',
  voice_status: 'Assistant Status',
  voice_mode_suffix: 'Mode',
  voice_context_title: 'Conversational Agent Context',
  voice_live_badge: 'Gemini AI Live Connected',
  voice_demo_badge: 'Interactive Demo Mode (Configure GEMINI_API_KEY in Vercel for live AI)',
  disease_title: 'AI Crop Leaf Diagnosis',
  disease_subtitle: 'Upload a photo of crop leaves. Gemini Vision detects infections and suggests treatment plans.',
  disease_upload: 'Drag and drop leaf image',
  disease_browse: 'Browse Files',
  disease_presets: 'Try Demo Leaf Samples',
  disease_download: 'Download Report',
  disease_speak: 'Play Voice Summary',
  disease_criteria: 'AI Validation Criteria',
  disease_awaiting: 'Awaiting Crop Leaf Photo',
  disease_new_analysis: 'New Analysis',
  disease_escalate_kvk: 'Escalate to KVK Officer',
  water_title: 'Water Budget Planner',
  water_subtitle: 'Optimize crop watering schedules based on local rainfall predictions and live moisture telemetry.',
  water_inputs: 'Input Variables',
  water_crop: 'Select Crop',
  water_size: 'Farm Size (Acres)',
  water_pool: 'Available Water Pool (Liters)',
  water_rain: 'Expected Precipitation (next 3 days)',
  water_generate: 'Generate Irrigation Schedule',
  water_plan_title: 'Weekly Water Allocation Plan',
  water_conserved: 'Water Conserved',
  water_elec_conserved: 'Electricity Conserved',
  water_daily_chart: 'Daily Water Allocation Volume (Liters)',
  comm_title: 'Community Intelligence Map',
  comm_subtitle: 'Neighborhood disease outbreaks, warning circles, and farmer-reported alerts',
  comm_all: 'All Outbreaks',
  comm_high: 'High Severity',
  comm_report_btn: 'Report Outbreak',
  comm_investigator: 'Hotspot Investigator',
  comm_stats: 'District Registry Stats',
  twin_title: 'AI Digital Twin Console',
  twin_subtitle: 'Continuous 3D farm simulation powered by Gemini & telemetry data',
  twin_timeline: 'Crop Growth Timeline',
  twin_training: 'AI Model Training Progress',
  twin_horizon: 'Predictive Weather Horizon',
  insights_title: 'Gemini Crop Advisory Engine',
  insights_subtitle: 'AI risk predictions, NPK balance, and KVK-verified escalation options.',
  insights_recalc: 'Recalculate Insights',
  settings_title: 'System Settings',
  settings_subtitle: 'Configure IoT polling intervals, voice synthesis settings, and threshold alarm modes.',
  settings_language: 'Application Language',
  settings_dark_mode: 'Application Dark Mode',
  settings_iot_interval: 'Simulated Telemetry Sync Interval',
  settings_voice_vol: 'Voice Assistant Volume',
  settings_alerts: 'Critical Outbreak Alarms',
  settings_reset: 'Reset Baseline Data',
  settings_save: 'Save Configurations',
  profile_title: 'Farmer Profile Portal',
  profile_subtitle: 'Manage cropping patterns, acreage registry, and DPDP Act 2023 consent preferences.',
  profile_name: 'Full Name',
  profile_phone: 'Contact Number',
  profile_crop: 'Cropping Category',
  profile_farm_size: 'Farm Acreage',
  profile_location: 'Farm Location',
  profile_save: 'Save Profile Credentials',
  notif_title: 'System Notification Center',
  notif_subtitle: 'Review farm sensor alerts and local pest outbreak messages.',
  notif_archive: 'Archive All Alerts',
  notif_empty: 'No outstanding alerts from farm sensor grids.',
  weather_title: 'Hyper-Local Microclimate Forecast',
  weather_subtitle: 'District weather station metrics and crop spray condition advisories.',
  weather_search: 'Search Odisha district (e.g. Cuttack, Puri)...',
  weather_search_btn: 'Search',
  weather_5day: '5-Day Outlook',
  schemes_title: 'Government Schemes Portal',
  schemes_subtitle: 'Check eligibility for Central & Odisha state farmer schemes, then apply on official portals.',
  schemes_search: 'Search schemes...',
  schemes_apply: 'Verify Eligibility',
  schemes_eligibility: 'Eligibility Criteria',
  schemes_official_note: 'Complements official portals — final applications stay on official government sites.',
  schemes_open_portal: 'Open Official Portal',
  reports_title: 'AI Farm Reports',
  reports_subtitle: 'Compile resource tracking, soil summaries, and yield forecasts into exportable briefs.',
  reports_generate: 'Generate New Report',
  reports_download: 'Download',
  impact_title: 'Impact & Sustainability Dashboard',
  impact_subtitle: 'Track water conservation, electricity savings, and crop protection outcomes.',
  btn_back: 'Return to Dashboard',
  btn_save: 'Save',
  btn_cancel: 'Cancel',
  btn_refresh: 'Refresh',
  lbl_status: 'Status',
  lbl_live: 'LIVE',
  lbl_optimal: 'OPTIMAL',
  lbl_warning: 'WARNING',
};

const hi: Translations = {
  brand_subtitle: 'आपका स्मार्ट खेत कमांड सेंटर',
  nav_dashboard: 'डैशबोर्ड',
  nav_digital_twin: 'डिजिटल ट्विन',
  nav_ai_insights: 'AI सुझाव',
  nav_disease: 'रोग पहचान',
  nav_voice: 'वॉयस असिस्टेंट',
  nav_community: 'सामुदायिक सूचना',
  nav_weather: 'मौसम',
  nav_water: 'जल बजट योजनाकार',
  nav_impact: 'प्रभाव विश्लेषण',
  nav_notifications: 'सूचनाएं',
  nav_profile: 'किसान प्रोफ़ाइल',
  nav_schemes: 'सरकारी योजनाएं',
  nav_reports: 'रिपोर्ट',
  nav_settings: 'सेटिंग्स',
  nav_core: 'मुख्य प्रणाली',
  nav_operations: 'संचालन',
  nav_portal: 'किसान पोर्टल',
  sidebar_stream_label: 'सिमुलेटेड IoT स्ट्रीम',
  sidebar_reset_title: 'डेटा रीसेट करें',
  sidebar_sign_out: 'लॉग आउट',
  hdr_search_placeholder: 'खेत मेट्रिक्स, AI सुझाव, योजनाएं खोजें...',
  hdr_live_stream: 'लाइव स्ट्रीमिंग',
  hdr_resume_stream: 'स्ट्रीम फिर शुरू करें',
  hdr_alerts_title: 'लाइव सिस्टम अलर्ट',
  hdr_no_warnings: 'कोई हालिया चेतावनी नहीं',
  hdr_enter_alerts: 'सूचना केंद्र खोलें',
  hdr_signed_in_as: 'लॉगिन उपयोगकर्ता',
  hdr_account_settings: 'खाता सेटिंग्स',
  hdr_light_mode: 'लाइट मोड में बदलें',
  hdr_dark_mode: 'डार्क मोड में बदलें',
  dash_title: 'खेत कमांड सेंटर',
  dash_subtitle: 'आपके खेत का रियल-टाइम डिजिटल ट्विन अवलोकन',
  dash_twin_active: 'AI डिजिटल ट्विन सक्रिय',
  dash_crop_stage: 'फसल अवस्था',
  dash_soil_health: 'मिट्टी स्वास्थ्य',
  dash_next_run: 'अगली सिंचाई',
  dash_vitality_score: 'खेत स्वास्थ्य स्कोर',
  dash_excel_growth: '✓ उत्तम वृद्धि अवस्था',
  dash_resource_deficit: '⚠ संसाधन कमी का संकेत',
  dash_gemini_advisory: 'जेमिनी दैनिक सलाह',
  dash_confidence: 'सटीकता',
  dash_risk_level: 'जोखिम स्तर',
  dash_apply_action: 'सुझाव लागू करें',
  dash_report_outcome: 'परिणाम दर्ज करें (ट्विन सीखता है)',
  dash_telemetry_section: 'लाइव टेलीमेट्री डायग्नोस्टिक्स (सिमुलेटेड)',
  dash_receiving_stream: 'डेटा स्ट्रीम प्राप्त हो रहा है',
  dash_soil_moisture: 'मिट्टी की नमी',
  dash_temperature: 'तापमान',
  dash_humidity: 'आर्द्रता',
  dash_solar_light: 'सौर प्रकाश',
  dash_health: 'स्वास्थ्य स्कोर',
  dash_nitrogen: 'नाइट्रोजन (N)',
  dash_water_level: 'टैंक जल स्तर',
  dash_rain_prob: 'बारिश संभावना',
  dash_wind_speed: 'हवा की गति',
  dash_air_quality: 'वायु गुणवत्ता',
  dash_ai_advisory: 'AI सलाह',
  dash_crop_intel: 'जेमिनी फसल इंटेलिजेंस',
  dash_realtime_pred: 'रियल-टाइम अनुमान',
  dash_disease_risk: 'रोग जोखिम',
  dash_diagnose_leaf: 'पत्ती जांचें',
  dash_yield_pred: 'उपज अनुमान',
  dash_view_yield: 'उपज देखें',
  dash_water_saved: 'जल बचत',
  dash_open_budget: 'बजट खोलें',
  dash_electricity: 'बिजली बचत',
  dash_analytics: 'विश्लेषण',
  dash_carbon: 'कार्बन कमी',
  dash_eco_report: 'इको रिपोर्ट',
  dash_ai_conf: 'AI विश्वास स्कोर',
  dash_ml_arch: 'ML आर्किटेक्चर',
  dash_twin_sandbox: 'डिजिटल ट्विन सैंडबॉक्स',
  dash_active_sim: 'सक्रिय सिमुलेशन',
  dash_enter_twin: 'पूरा डिजिटल ट्विन पेज खोलें',
  dash_quick_commands: 'त्वरित कमांड शॉर्टकट',
  dash_cmd_upload: 'फसल फोटो अपलोड',
  dash_cmd_voice: 'AI से बात करें',
  dash_cmd_water: 'जल योजनाकार खोलें',
  dash_cmd_map: 'सामुदायिक नक्शा',
  dash_cmd_report: 'AI रिपोर्ट बनाएं',
  dash_cmd_export: 'डेटा एक्सपोर्ट करें',
  dash_cmd_register: 'नया खेत जोड़ें',
  dash_cmd_alerts: 'सूचनाएं देखें',
  dash_analytics_panel: 'इंटरैक्टिव विश्लेषण पैनल',
  dash_charts_title: 'खेत प्रदर्शन और निदान चार्ट',
  dash_regional_alerts: 'क्षेत्रीय अलर्ट अपडेट',
  dash_access_intel: 'सामुदायिक अलर्ट फ़ीड खोलें',
  dash_radius_map: 'सक्रिय अलर्ट दायरा नक्शा',
  dash_maximize_map: 'पूरा नक्शा खोलें',
  dash_timeline: 'खेत गतिविधि समयरेखा',
  dash_notif_center: 'सक्रिय सूचना केंद्र',
  dash_review_alerts: 'सभी अलर्ट देखें',
  dash_yield: 'उपज सुधार',
  voice_title: 'बहुभाषी वॉयस AI असिस्टेंट',
  voice_subtitle: 'खेती से जुड़े सवाल पूछें और आवाज में सुझाव पाएं। समर्थित: हिंदी, अंग्रेज़ी, और ओड़िया।',
  voice_listening: 'आवाज़ सुन रहा है...',
  voice_processing: 'AI सलाह प्रोसेस हो रही है...',
  voice_click_mic: 'बोलने के लिए माइक्रोफ़ोन दबाएं या नीचे दिए गए प्रश्न चुनें',
  voice_presets: 'त्वरित खेती प्रश्न',
  voice_farmer: 'किसान',
  voice_ai_response: 'किसान AI उत्तर',
  voice_placeholder: 'खाद, कीट, बारिश या सरकारी योजनाओं के बारे में पूछें...',
  voice_status: 'असिस्टेंट स्थिति',
  voice_mode_suffix: 'मोड',
  voice_context_title: 'फार्म संदर्भ',
  voice_live_badge: 'जेमिनी AI लाइव जुड़ा है',
  voice_demo_badge: 'इंटरैक्टिव डेमो मोड (लाइव AI के लिए Vercel में GEMINI_API_KEY जोड़ें)',
  disease_title: 'AI फसल पत्ती निदान',
  disease_subtitle: 'फसल की पत्ती की फोटो अपलोड करें। Gemini Vision संक्रमण की पहचान कर उपचार सुझाता है।',
  disease_upload: 'पत्ती की छवि खींचकर छोड़ें',
  disease_browse: 'फ़ाइल चुनें',
  disease_presets: 'डेमो पत्ती परीक्षण',
  disease_download: 'रिपोर्ट डाउनलोड करें',
  disease_speak: 'आवाज़ में सुनें',
  disease_criteria: 'AI सत्यापन नियम',
  disease_awaiting: 'फसल पत्ती की फोटो की प्रतीक्षा है',
  disease_new_analysis: 'नई जांच करें',
  disease_escalate_kvk: 'KVK अधिकारी को भेजें',
  water_title: 'जल बजट योजनाकार',
  water_subtitle: 'स्थानीय बारिश अनुमान और मिट्टी की नमी के अनुसार सिंचाई समय तय करें।',
  water_inputs: 'खेत पैरामीटर',
  water_crop: 'फसल चुनें',
  water_size: 'खेत का आकार (एकड़)',
  water_pool: 'उपलब्ध जल स्रोत (लीटर)',
  water_rain: 'अपेक्षित बारिश (अगले 3 दिन)',
  water_generate: 'सिंचाई शेड्यूल बनाएं',
  water_plan_title: 'साप्ताहिक जल आवंटन योजना',
  water_conserved: 'जल संरक्षण',
  water_elec_conserved: 'बिजली बचत',
  water_daily_chart: 'दैनिक जल आवंटन (लीटर)',
  comm_title: 'सामुदायिक इंटेलिजेंस मानचित्र',
  comm_subtitle: 'आसपास के खेतों में रोग प्रकोप और किसान द्वारा रिपोर्ट किए गए अलर्ट',
  comm_all: 'सभी प्रकोप',
  comm_high: 'उच्च जोखिम',
  comm_report_btn: 'प्रकोप रिपोर्ट करें',
  comm_investigator: 'हॉटस्पॉट विवरण',
  comm_stats: 'जिला पंजीकरण आंकड़े',
  twin_title: 'AI डिजिटल ट्विन कंसोल',
  twin_subtitle: 'Gemini और सेंसर डेटा पर आधारित लाइव 3D खेत सिमुलेशन',
  twin_timeline: 'फसल वृद्धि समयरेखा',
  twin_training: 'AI मॉडल प्रशिक्षण प्रगति',
  twin_horizon: 'अनुमानित मौसम पूर्वानुमान',
  insights_title: 'जेमिनी फसल सलाह इंजन',
  insights_subtitle: 'AI जोखिम पूर्वानुमान, NPK संतुलन और KVK विशेषज्ञ परामर्श।',
  insights_recalc: 'सुझाव अपडेट करें',
  settings_title: 'सिस्टम सेटिंग्स',
  settings_subtitle: 'टेलीमेट्री अंतराल, वॉयस वॉल्यूम और अलर्ट नियम सेट करें।',
  settings_language: 'ऐप भाषा',
  settings_dark_mode: 'डार्क मोड',
  settings_iot_interval: 'टेलीमेट्री सिंक अंतराल',
  settings_voice_vol: 'वॉयस असिस्टेंट वॉल्यूम',
  settings_alerts: 'रोग प्रकोप अलर्ट',
  settings_reset: 'डेटा रीसेट करें',
  settings_save: 'सेटिंग्स सहेजें',
  profile_title: 'किसान प्रोफ़ाइल पोर्टल',
  profile_subtitle: 'फसल विवरण, भूमि रकबा और DPDP Act 2023 सहमति प्रबंधित करें।',
  profile_name: 'पूरा नाम',
  profile_phone: 'मोबाइल नंबर',
  profile_crop: 'फसल श्रेणी',
  profile_farm_size: 'खेत का आकार',
  profile_location: 'खेत का स्थान',
  profile_save: 'प्रोफ़ाइल सहेजें',
  notif_title: 'सूचना केंद्र',
  notif_subtitle: 'खेत सेंसर अलर्ट और स्थानीय रोग चेतावनी देखें।',
  notif_archive: 'सभी अलर्ट संग्रहीत करें',
  notif_empty: 'कोई लंबित अलर्ट नहीं है।',
  weather_title: 'स्थानीय मौसम पूर्वानुमान',
  weather_subtitle: 'जिला मौसम आंकड़े और छिड़काव सलाह।',
  weather_search: 'ओडिशा जिला खोजें (जैसे Cuttack, Puri)...',
  weather_search_btn: 'खोजें',
  weather_5day: '5 दिन का अनुमान',
  schemes_title: 'सरकारी योजना पोर्टल',
  schemes_subtitle: 'केंद्र और ओडिशा राज्य की किसान योजनाओं की पात्रता जांचें और आधिकारिक पोर्टल पर आवेदन करें।',
  schemes_search: 'योजना खोजें...',
  schemes_apply: 'पात्रता जांचें',
  schemes_eligibility: 'पात्रता मापदंड',
  schemes_official_note: 'आधिकारिक पोर्टल का पूरक — अंतिम आवेदन सरकारी वेबसाइट पर ही जमा होता है।',
  schemes_open_portal: 'आधिकारिक पोर्टल खोलें',
  reports_title: 'AI खेत रिपोर्ट',
  reports_subtitle: 'जल बचत, मिट्टी स्थिति और उपज अनुमान की रिपोर्ट डाउनलोड करें।',
  reports_generate: 'नई रिपोर्ट बनाएं',
  reports_download: 'डाउनलोड',
  impact_title: 'प्रभाव और स्थिरता डैशबोर्ड',
  impact_subtitle: 'जल संरक्षण, बिजली बचत और फसल सुरक्षा परिणाम देखें।',
  btn_back: 'डैशबोर्ड पर वापस जाएं',
  btn_save: 'सहेजें',
  btn_cancel: 'रद्द करें',
  btn_refresh: 'ताज़ा करें',
  lbl_status: 'स्थिति',
  lbl_live: 'लाइव',
  lbl_optimal: 'उत्तम',
  lbl_warning: 'चेतावनी',
};

const od: Translations = {
  brand_subtitle: 'ଆପଣଙ୍କ ଜମିର କମାଣ୍ଡ ସେଣ୍ଟର',
  nav_dashboard: 'ଡ୍ୟାସବୋର୍ଡ',
  nav_digital_twin: 'ଡିଜିଟାଲ ଟ୍ୱିନ',
  nav_ai_insights: 'AI ସୁଝାବ',
  nav_disease: 'ରୋଗ ଚିହ୍ନଟ',
  nav_voice: 'ଭଏସ ସହାୟକ',
  nav_community: 'ସାମୁଦାୟିକ ସୂଚନା',
  nav_weather: 'ପାଗ',
  nav_water: 'ଜଳ ବଜେଟ ଯୋଜନା',
  nav_impact: 'ପ୍ରଭାବ ବିଶ୍ଳେଷଣ',
  nav_notifications: 'ବିଜ୍ଞପ୍ତି',
  nav_profile: 'କୃଷକ ପ୍ରୋଫାଇଲ',
  nav_schemes: 'ସରକାରୀ ଯୋଜନା',
  nav_reports: 'ରିପୋର୍ଟ',
  nav_settings: 'ସେଟିଂ',
  nav_core: 'ମୂଳ ସିଷ୍ଟମ',
  nav_operations: 'ପରିଚାଳନା',
  nav_portal: 'କୃଷକ ପୋର୍ଟାଲ',
  sidebar_stream_label: 'ସିମୁଲେଟେଡ୍ IoT ଷ୍ଟ୍ରିମ୍',
  sidebar_reset_title: 'ଡାଟା ରିସେଟ କରନ୍ତୁ',
  sidebar_sign_out: 'ସାଇନ୍ ଆଉଟ୍',
  hdr_search_placeholder: 'ଜମି ମେଟ୍ରିକ୍ସ, AI ସୁଝାବ, ଯୋଜନା ଖୋଜନ୍ତୁ...',
  hdr_live_stream: 'ଲାଇଭ ଷ୍ଟ୍ରିମ',
  hdr_resume_stream: 'ଷ୍ଟ୍ରିମ ଆରମ୍ଭ କରନ୍ତୁ',
  hdr_alerts_title: 'ଲାଇଭ ସିଷ୍ଟମ ଆଲର୍ଟ',
  hdr_no_warnings: 'କୌଣସି ନୂଆ ଚେତାବନୀ ନାହିଁ',
  hdr_enter_alerts: 'ବିଜ୍ଞପ୍ତି କେନ୍ଦ୍ର ଖୋଲନ୍ତୁ',
  hdr_signed_in_as: 'ଲଗଇନ୍ ବ୍ୟବହାରକାରୀ',
  hdr_account_settings: 'ଆକାଉଣ୍ଟ ସେଟିଂ',
  hdr_light_mode: 'ଲାଇଟ୍ ମୋଡ୍',
  hdr_dark_mode: 'ଡାର୍କ ମୋଡ୍',
  dash_title: 'ଜମି କମାଣ୍ଡ ସେଣ୍ଟର',
  dash_subtitle: 'ଆପଣଙ୍କ ଜମିର ରିଅଲ-ଟାଇମ ଡିଜିଟାଲ ଟ୍ୱିନ ଅବଲୋକନ',
  dash_twin_active: 'AI ଡିଜିଟାଲ ଟ୍ୱିନ ସକ୍ରିୟ',
  dash_crop_stage: 'ଫସଲ ଅବସ୍ଥା',
  dash_soil_health: 'ମାଟି ସ୍ୱାସ୍ଥ୍ୟ',
  dash_next_run: 'ପରବର୍ତ୍ତୀ ଜଳସେଚନ',
  dash_vitality_score: 'ଜମି ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର',
  dash_excel_growth: '✓ ଉତ୍ତମ ବୃଦ୍ଧି ଅବସ୍ଥା',
  dash_resource_deficit: '⚠ ସମ୍ବଳ ଅଭାବ ସୂଚନା',
  dash_gemini_advisory: 'ଜେମିନି ଦୈନିକ ପରାମର୍ଶ',
  dash_confidence: 'ସଠିକତା',
  dash_risk_level: 'ବିପଦ ସ୍ତର',
  dash_apply_action: 'ପରାମର୍ଶ ଲାଗୁ କରନ୍ତୁ',
  dash_report_outcome: 'ଫଳାଫଳ ଜଣାନ୍ତୁ (ଟ୍ୱିନ୍ ଶିଖେ)',
  dash_telemetry_section: 'ଲାଇଭ ଟେଲିମେଟ୍ରି ଡାଟା (ସିମୁଲେଟେଡ୍)',
  dash_receiving_stream: 'ଡାଟା ଷ୍ଟ୍ରିମ ଚାଲୁଅଛି',
  dash_soil_moisture: 'ମାଟି ଆର୍ଦ୍ରତା',
  dash_temperature: 'ତାପମାତ୍ରା',
  dash_humidity: 'ଆର୍ଦ୍ରତା',
  dash_solar_light: 'ସୌର ଆଲୋକ',
  dash_health: 'ସ୍ବାସ୍ଥ୍ୟ ସ୍କୋର',
  dash_nitrogen: 'ନାଇଟ୍ରୋଜେନ (N)',
  dash_water_level: 'ଟ୍ୟାଙ୍କ ଜଳ ସ୍ତର',
  dash_rain_prob: 'ବର୍ଷା ସମ୍ଭାବନା',
  dash_wind_speed: 'ପବନ ବେଗ',
  dash_air_quality: 'ବାୟୁ ଗୁଣବତ୍ତା',
  dash_ai_advisory: 'AI ପରାମର୍ଶ',
  dash_crop_intel: 'ଜେମିନି ଫସଲ ବୁଦ୍ଧିମତ୍ତା',
  dash_realtime_pred: 'ରିଅଲ-ଟାଇମ ପୂର୍ବାନୁମାନ',
  dash_disease_risk: 'ରୋଗ ବିପଦ',
  dash_diagnose_leaf: 'ପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ',
  dash_yield_pred: 'ଅମଳ ଅନୁମାନ',
  dash_view_yield: 'ଅମଳ ଦେଖନ୍ତୁ',
  dash_water_saved: 'ଜଳ ସଂରକ୍ଷଣ',
  dash_open_budget: 'ବଜେଟ ଖୋଲନ୍ତୁ',
  dash_electricity: 'ବିଦ୍ୟୁତ ସଞ୍ଚୟ',
  dash_analytics: 'ବିଶ୍ଳେଷଣ',
  dash_carbon: 'କାର୍ବନ ହ୍ରାସ',
  dash_eco_report: 'ଇକୋ ରିପୋର୍ଟ',
  dash_ai_conf: 'AI ବିଶ୍ୱାସ ସ୍ତର',
  dash_ml_arch: 'ML ଆର୍କିଟେକ୍ଚର',
  dash_twin_sandbox: 'ଡିଜିଟାଲ ଟ୍ୱିନ ସ୍ୟାଣ୍ଡବକ୍ସ',
  dash_active_sim: 'ସକ୍ରିୟ ସିମୁଲେସନ',
  dash_enter_twin: 'ସମ୍ପୂର୍ଣ୍ଣ ଡିଜିଟାଲ ଟ୍ୱିନ ଦେଖନ୍ତୁ',
  dash_quick_commands: 'ତ୍ୱରିତ କମାଣ୍ଡ ସର୍ଟକଟ୍',
  dash_cmd_upload: 'ଫସଲ ଫଟୋ ଅପଲୋଡ',
  dash_cmd_voice: 'AI ସହିତ କଥା ହୁଅନ୍ତୁ',
  dash_cmd_water: 'ଜଳ ଯୋଜନା ଖୋଲନ୍ତୁ',
  dash_cmd_map: 'ସାମୁଦାୟିକ ମାନଚିତ୍ର',
  dash_cmd_report: 'AI ରିପୋର୍ଟ ତିଆରି',
  dash_cmd_export: 'ଡାଟା ଏକ୍ସପୋର୍ଟ',
  dash_cmd_register: 'ନୂଆ ଜମି ଯୋଗ କରନ୍ତୁ',
  dash_cmd_alerts: 'ବିଜ୍ଞପ୍ତି ଦେଖନ୍ତୁ',
  dash_analytics_panel: 'ଇଣ୍ଟରଆକ୍ଟିଭ ବିଶ୍ଳେଷଣ ପ୍ୟାନେଲ',
  dash_charts_title: 'ଜମି ପ୍ରଦର୍ଶନ ଏବଂ ନିଦାନ ଚାର୍ଟ',
  dash_regional_alerts: 'ଆଞ୍ଚଳିକ ଆଲର୍ଟ ଅପଡେଟ',
  dash_access_intel: 'ସାମୁଦାୟିକ ଆଲର୍ଟ ଦେଖନ୍ତୁ',
  dash_radius_map: 'ସକ୍ରିୟ ଆଲର୍ଟ ପରିଧି ମାନଚିତ୍ର',
  dash_maximize_map: 'ମାନଚିତ୍ର ବଡ଼ କରନ୍ତୁ',
  dash_timeline: 'ଜମି କାର୍ଯ୍ୟକଳାପ ସମୟସାରଣୀ',
  dash_notif_center: 'ସକ୍ରିୟ ବିଜ୍ଞପ୍ତି କେନ୍ଦ୍ର',
  dash_review_alerts: 'ସମସ୍ତ ଆଲର୍ଟ ଦେଖନ୍ତୁ',
  dash_yield: 'ଫସଲ ବୃଦ୍ଧି',
  voice_title: 'ବହୁଭାଷୀ ଭଏସ AI ସହାୟକ',
  voice_subtitle: 'ଚାଷ ସଂକ୍ରାନ୍ତ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ। ସମର୍ଥିତ: ଇଂରାଜୀ, ହିନ୍ଦୀ, ଏବଂ ଓଡ଼ିଆ।',
  voice_listening: 'ଭଏସ ଶୁଣୁଛି...',
  voice_processing: 'AI ପ୍ରକ୍ରିୟା ଚାଲୁଛି...',
  voice_click_mic: 'କହିବା ପାଇଁ ମାଇକ ଦବାନ୍ତୁ କିମ୍ବା ତଳ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ',
  voice_presets: 'ତ୍ୱରିତ ଚାଷ ପ୍ରଶ୍ନ',
  voice_farmer: 'କୃଷକ',
  voice_ai_response: 'କିସାନ AI ଉତ୍ତର',
  voice_placeholder: 'ସାର, ରୋଗ, ବର୍ଷା କିମ୍ବା ସରକାରୀ ଯୋଜନା ବିଷୟରେ ପଚାରନ୍ତୁ...',
  voice_status: 'ସହାୟକ ସ୍ଥିତି',
  voice_mode_suffix: 'ମୋଡ୍',
  voice_context_title: 'ଜମି ସନ୍ଦର୍ଭ',
  voice_live_badge: 'ଜେମିନି AI ଲାଇଭ ସଂଯୁକ୍ତ',
  voice_demo_badge: 'ଇଣ୍ଟରଆକ୍ଟିଭ ଡେମୋ ମୋଡ୍ (ଲାଇଭ AI ପାଇଁ Vercel ରେ GEMINI_API_KEY ଦିଅନ୍ତୁ)',
  disease_title: 'AI ଫସଲ ପତ୍ର ନିଦାନ',
  disease_subtitle: 'ଫସଲ ପତ୍ରର ଫଟୋ ଅପଲୋଡ କରନ୍ତୁ। Gemini Vision ସଂକ୍ରମଣ ଚିହ୍ନଟ କରିବ।',
  disease_upload: 'ପତ୍ର ଛବି ଏଠାରେ ଛାଡ଼ନ୍ତୁ',
  disease_browse: 'ଫାଇଲ ଚୟନ',
  disease_presets: 'ଡେମୋ ପତ୍ର ପରୀକ୍ଷଣ',
  disease_download: 'ରିପୋର୍ଟ ଡାଉନଲୋଡ',
  disease_speak: 'ଭଏସ ଶୁଣନ୍ତୁ',
  disease_criteria: 'AI ଯାଞ୍ଚ ନିୟମ',
  disease_awaiting: 'ଫସଲ ପତ୍ର ଫଟୋ ଅପେକ୍ଷାରେ',
  disease_new_analysis: 'ନୂଆ ଯାଞ୍ଚ',
  disease_escalate_kvk: 'KVK ଅଧିକାରୀଙ୍କୁ ପଠାନ୍ତୁ',
  water_title: 'ଜଳ ବଜେଟ ଯୋଜନାକାର',
  water_subtitle: 'ବର୍ଷା ପୂର୍ବାନୁମାନ ଏବଂ ମାଟି ଆର୍ଦ୍ରତା ଅନୁଯାୟୀ ଜଳସେଚନ ସମୟ ସ୍ଥିର କରନ୍ତୁ।',
  water_inputs: 'ଜମି ବିବରଣୀ',
  water_crop: 'ଫସଲ ବାଛନ୍ତୁ',
  water_size: 'ଜମି ଆକାର (ଏକର)',
  water_pool: 'ଉପଲବ୍ଧ ଜଳ (ଲିଟର)',
  water_rain: 'ଆଶାକରାଯାଉଥିବା ବର୍ଷା (ଆଗାମୀ ୩ ଦିନ)',
  water_generate: 'ଜଳସେଚନ ସୂଚୀ ତିଆରି କରନ୍ତୁ',
  water_plan_title: 'ସାପ୍ତାହିକ ଜଳ ବଣ୍ଟନ ଯୋଜନା',
  water_conserved: 'ଜଳ ସଂରକ୍ଷଣ',
  water_elec_conserved: 'ବିଦ୍ୟୁତ ସଞ୍ଚୟ',
  water_daily_chart: 'ଦୈନିକ ଜଳ ପରିମାଣ (ଲିଟର)',
  comm_title: 'ସାମୁଦାୟିକ ଇଣ୍ଟେଲିଜେନ୍ସ ମାନଚିତ୍ର',
  comm_subtitle: 'ଆଖପାଖ ଜମିରେ ରୋଗ ସଂକ୍ରମଣ ଏବଂ କୃଷକଙ୍କ ଦ୍ୱାରା ପଠାଯାଇଥିବା ସତର୍କତା',
  comm_all: 'ସମସ୍ତ ସଂକ୍ରମଣ',
  comm_high: 'ଅଧିକ ବିପଦ',
  comm_report_btn: 'ରୋଗ ରିପୋର୍ଟ କରନ୍ତୁ',
  comm_investigator: 'ହଟସ୍ପଟ ବିବରଣୀ',
  comm_stats: 'ଜିଲ୍ଲା ପଞ୍ଜୀକରଣ ତଥ୍ୟ',
  twin_title: 'AI ଡିଜିଟାଲ ଟ୍ୱିନ କନସୋଲ',
  twin_subtitle: 'ଜେମିନି ଏବଂ ସେନ୍ସର ତଥ୍ୟ ଦ୍ୱାରା ଚାଳିତ 3D ଜମି ସିମୁଲେସନ',
  twin_timeline: 'ଫସଲ ବୃଦ୍ଧି ସମୟସାରଣୀ',
  twin_training: 'AI ମଡେଲ ପ୍ରଶିକ୍ଷଣ ପ୍ରଗତି',
  twin_horizon: 'ପାଗ ପୂର୍ବାନୁମାନ',
  insights_title: 'ଜେମିନି ଫସଲ ପରାମର୍ଶ ଇଞ୍ଜିନ',
  insights_subtitle: 'AI ବିପଦ ଅନୁମାନ, NPK ସନ୍ତୁଳନ ଏବଂ KVK ବିଶେଷଜ୍ଞ ପରାମର୍ଶ।',
  insights_recalc: 'ପରାମର୍ଶ ଅପଡେଟ କରନ୍ତୁ',
  settings_title: 'ସିଷ୍ଟମ ସେଟିଂ',
  settings_subtitle: 'IoT ଷ୍ଟ୍ରିମ ଅବଧି, ଭଏସ ସେଟିଂ ଏବଂ ଆଲର୍ଟ ନିୟମ ପରିଚାଳନା କରନ୍ତୁ।',
  settings_language: 'ଆପ୍ ଭାଷା',
  settings_dark_mode: 'ଡାର୍କ ମୋଡ',
  settings_iot_interval: 'ଟେଲିମେଟ୍ରି ସିଙ୍କ ଅବଧି',
  settings_voice_vol: 'ଭଏସ ଭଲ୍ୟୁମ',
  settings_alerts: 'ରୋଗ ଆଲର୍ଟ',
  settings_reset: 'ଡାଟା ରିସେଟ',
  settings_save: 'ସେଟିଂ ସଂରକ୍ଷଣ',
  profile_title: 'କୃଷକ ପ୍ରୋଫାଇଲ ପୋର୍ଟାଲ',
  profile_subtitle: 'ଫସଲ ବିବରଣୀ, ଜମି ଆକାର ଏବଂ DPDP Act 2023 ସମ୍ମତି ପରିଚାଳନା କରନ୍ତୁ।',
  profile_name: 'ପୂରା ନାମ',
  profile_phone: 'ମୋବାଇଲ ନମ୍ବର',
  profile_crop: 'ଫସଲ ଶ୍ରେଣୀ',
  profile_farm_size: 'ଜମି ଆକାର',
  profile_location: 'ଜମି ଅବସ୍ଥାନ',
  profile_save: 'ପ୍ରୋଫାଇଲ ସଂରକ୍ଷଣ',
  notif_title: 'ବିଜ୍ଞପ୍ତି କେନ୍ଦ୍ର',
  notif_subtitle: 'ଜମି ସେନ୍ସର ଆଲର୍ଟ ଏବଂ ଆଞ୍ଚଳିକ ରୋଗ ସତର୍କତା ଦେଖନ୍ତୁ।',
  notif_archive: 'ସମସ୍ତ ଆଲର୍ଟ ଆର୍କାଇଭ',
  notif_empty: 'ଜମି ସେନ୍ସରରୁ କୌଣସି ବାକି ଆଲର୍ଟ ନାହିଁ।',
  weather_title: 'ସ୍ଥାନୀୟ ପାଗ ଅନୁମାନ',
  weather_subtitle: 'ଜିଲ୍ଲା ପାଗ ତଥ୍ୟ ଏବଂ ସ୍ପ୍ରେ ପରାମର୍ଶ।',
  weather_search: 'ଓଡ଼ିଶା ଜିଲ୍ଲା ଖୋଜନ୍ତୁ (ଯେପରି Cuttack, Puri)...',
  weather_search_btn: 'ଖୋଜନ୍ତୁ',
  weather_5day: '୫ ଦିନର ପାଗ ଅନୁମାନ',
  schemes_title: 'ସରକାରୀ ଯୋଜନା ପୋର୍ଟାଲ',
  schemes_subtitle: 'କେନ୍ଦ୍ର ଓ ଓଡ଼ିଶା ସରକାରଙ୍କ କୃଷକ ଯୋଜନା ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ସରକାରୀ ପୋର୍ଟାଲରେ ଆବେଦନ କରନ୍ତୁ।',
  schemes_search: 'ଯୋଜନା ଖୋଜନ୍ତୁ...',
  schemes_apply: 'ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ',
  schemes_eligibility: 'ଯୋଗ୍ୟତା ମାନଦଣ୍ଡ',
  schemes_official_note: 'ସରକାରୀ ପୋର୍ଟାଲର ସହାୟକ — ଚୂଡ଼ାନ୍ତ ଆବେଦନ ସରକାରୀ ୱେବସାଇଟରେ ହେବ।',
  schemes_open_portal: 'ସରକାରୀ ପୋର୍ଟାଲ ଖୋଲନ୍ତୁ',
  reports_title: 'AI ଜମି ରିପୋର୍ଟ',
  reports_subtitle: 'ଜଳ ସଞ୍ଚୟ, ମାଟି ସ୍ଥିତି ଏବଂ ଅମଳ ରିପୋର୍ଟ ଡାଉନଲୋଡ କରନ୍ତୁ।',
  reports_generate: 'ନୂଆ ରିପୋର୍ଟ ତିଆରି',
  reports_download: 'ଡାଉନଲୋଡ',
  impact_title: 'ପ୍ରଭାବ ଏବଂ ସ୍ଥାୟୀତ୍ୱ ଡ୍ୟାସବୋର୍ଡ',
  impact_subtitle: 'ଜଳ ସଂରକ୍ଷଣ, ବିଦ୍ୟୁତ ସଞ୍ଚୟ ଏବଂ ଫସଲ ସୁରକ୍ଷା ଫଳାଫଳ ଦେଖନ୍ତୁ।',
  btn_back: 'ଡ୍ୟାସବୋର୍ଡ କୁ ଫେରନ୍ତୁ',
  btn_save: 'ସଂରକ୍ଷଣ',
  btn_cancel: 'ବାତିଲ',
  btn_refresh: 'ରିଫ୍ରେଶ',
  lbl_status: 'ସ୍ଥିତି',
  lbl_live: 'ଲାଇଭ',
  lbl_optimal: 'ଉତ୍ତମ',
  lbl_warning: 'ଚେତାବନୀ',
};

export const allTranslations: Record<Language, Translations> = { English: en, Hindi: hi, Odia: od };

export function useTranslations(lang: Language): Translations {
  return allTranslations[lang] ?? en;
}

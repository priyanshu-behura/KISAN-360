// ─── Kisan Alert 360° – Simple Farmer-Friendly Translations ──────────
// Supports: English | हिन्दी (Hindi) | ଓଡ଼ିଆ (Odia)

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
  // Location Card ("Aapki Jagah")
  loc_title: string;
  loc_why_text: string;
  loc_allow_gps: string;
  loc_refresh: string;
  loc_change: string;
  loc_manual_title: string;
  loc_detecting: string;
  loc_denied_msg: string;
  loc_unavailable_msg: string;
  loc_state: string;
  loc_district: string;
  loc_block: string;
  loc_village: string;
  loc_village_placeholder: string;
  loc_save_btn: string;
  // Landing Page
  land_badge: string;
  land_hero_title: string;
  land_hero_subtitle: string;
  land_hero_desc: string;
  land_cta_start: string;
  land_cta_explore: string;
  land_features_title: string;
  land_features_subtitle: string;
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
  voice_odia_unavailable: string;
  voice_speak_btn: string;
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
  // Digital Twin ("Mera Khet")
  twin_title: string;
  twin_subtitle: string;
  twin_timeline: string;
  twin_training: string;
  twin_horizon: string;
  // Insights ("Fasal ka Khatra")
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
  // Profile ("Meri Jankari")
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
  // Schemes ("Sarkari Yojana")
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
  // Impact ("Meri Kheti ki Jankari")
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
  brand_subtitle: 'Your Simple Farming Helper',
  nav_dashboard: 'Mera Kheti Home',
  nav_digital_twin: 'Mera Khet',
  nav_ai_insights: 'Crop Risk Check',
  nav_disease: 'Check Crop Leaf',
  nav_voice: 'Speak & Ask',
  nav_community: 'Village Farm Alerts',
  nav_weather: 'Weather Update',
  nav_water: 'Water Plan',
  nav_impact: 'My Farm Summary',
  nav_notifications: 'Important Alerts',
  nav_profile: 'My Details',
  nav_schemes: 'Govt. Schemes',
  nav_reports: 'Farm Reports',
  nav_settings: 'Settings',
  nav_core: 'Main Services',
  nav_operations: 'Farm Care',
  nav_portal: 'My Account',
  sidebar_stream_label: 'Field Sensor Updates',
  sidebar_reset_title: 'Reset Demo Numbers',
  sidebar_sign_out: 'Sign Out',
  hdr_search_placeholder: 'Search crop care, water plan, schemes...',
  hdr_live_stream: 'Updates On',
  hdr_resume_stream: 'Turn Updates On',
  hdr_alerts_title: 'Important Alerts',
  hdr_no_warnings: 'No new alerts right now.',
  hdr_enter_alerts: 'See All Alerts',
  hdr_signed_in_as: 'Signed in as',
  hdr_account_settings: 'App Settings',
  hdr_light_mode: 'Use Bright White Theme',
  hdr_dark_mode: 'Use Dark Theme',
  loc_title: 'Your Location',
  loc_why_text: 'Share your location to get accurate weather, nearby village alerts, and state schemes.',
  loc_allow_gps: 'Use My Current Location',
  loc_refresh: 'Refresh Location',
  loc_change: 'Change Location',
  loc_manual_title: 'Choose Your Village / Town',
  loc_detecting: 'Finding your location...',
  loc_denied_msg: 'Location permission was blocked. Please choose your village or town below.',
  loc_unavailable_msg: 'Could not read GPS location right now. Please select your village or town below.',
  loc_state: 'State',
  loc_district: 'District',
  loc_block: 'Block / Tehsil',
  loc_village: 'Village / Town',
  loc_village_placeholder: 'Type your village or town name',
  loc_save_btn: 'Save Location',
  land_badge: 'Easy Farming Helper · English · हिन्दी · ଓଡ଼ିଆ',
  land_hero_title: 'Namaste Kisan Bhai!',
  land_hero_subtitle: 'We will help you take care of your crops.',
  land_hero_desc: 'Crop care advice, water planning, village pest alerts, and government schemes — all in simple words.',
  land_cta_start: 'Open My Farm App',
  land_cta_explore: 'See What It Does',
  land_features_title: 'How Kisan Alert 360° Helps You',
  land_features_subtitle: 'Simple tools made for everyday farming in your own language.',
  dash_title: 'Namaste',
  dash_subtitle: 'Here is today’s simple update for your farm',
  dash_twin_active: 'Farm Guide Active',
  dash_crop_stage: 'Crop Stage',
  dash_soil_health: 'Soil Health',
  dash_next_run: 'Next Watering',
  dash_vitality_score: 'Crop Health Score',
  dash_excel_growth: 'Crop looks healthy',
  dash_resource_deficit: 'Needs attention',
  dash_gemini_advisory: "Today's Advice",
  dash_confidence: 'Surety',
  dash_risk_level: 'Risk',
  dash_apply_action: 'Open Water Plan',
  dash_report_outcome: 'Update What You Did',
  dash_telemetry_section: 'Today’s Field Conditions (Sample Data)',
  dash_receiving_stream: 'Updating',
  dash_soil_moisture: 'Soil Moisture',
  dash_temperature: 'Temperature',
  dash_humidity: 'Air Moisture',
  dash_solar_light: 'Sunlight',
  dash_health: 'Health Score',
  dash_nitrogen: 'Nitrogen (N)',
  dash_water_level: 'Water Tank',
  dash_rain_prob: 'Rain Chance',
  dash_wind_speed: 'Wind Speed',
  dash_air_quality: 'Air Quality',
  dash_ai_advisory: 'Farm Advice',
  dash_crop_intel: 'Quick Farm Summary',
  dash_realtime_pred: 'Updated Today',
  dash_disease_risk: 'Disease Risk',
  dash_diagnose_leaf: 'Check Leaf Photo',
  dash_yield_pred: 'Expected Harvest',
  dash_view_yield: 'See Details',
  dash_water_saved: 'Water Saved',
  dash_open_budget: 'Plan Water',
  dash_electricity: 'Power Saved',
  dash_analytics: 'See Report',
  dash_carbon: 'Clean Air Saved',
  dash_eco_report: 'See Impact',
  dash_ai_conf: 'Advice Surety',
  dash_ml_arch: 'How App Works',
  dash_twin_sandbox: 'Mera Khet View',
  dash_active_sim: 'Sample View',
  dash_enter_twin: 'Open Mera Khet',
  dash_quick_commands: 'Quick Actions',
  dash_cmd_upload: 'Check Leaf Photo',
  dash_cmd_voice: 'Speak & Ask',
  dash_cmd_water: 'Water Plan',
  dash_cmd_map: 'Village Alerts',
  dash_cmd_report: 'Make Report',
  dash_cmd_export: 'Download Summary',
  dash_cmd_register: 'Add Another Field',
  dash_cmd_alerts: 'See Alerts',
  dash_analytics_panel: 'Farm Charts',
  dash_charts_title: 'Weekly Moisture, Water & Crop Progress',
  dash_regional_alerts: 'Nearby Village Updates',
  dash_access_intel: 'Open Village Alerts Map',
  dash_radius_map: 'Nearby Alert Area',
  dash_maximize_map: 'Open Full Map',
  dash_timeline: 'Recent Farm Work',
  dash_notif_center: 'Recent Alerts',
  dash_review_alerts: 'View All Alerts',
  dash_yield: 'Harvest Growth',
  voice_title: 'Speak & Ask (Voice Helper)',
  voice_subtitle: 'Tap the microphone and ask your question in English, Hindi, or Odia.',
  voice_listening: 'Listening... please speak now',
  voice_processing: 'Getting your answer...',
  voice_click_mic: 'Tap the microphone and ask your question',
  voice_presets: 'Tap a Common Question',
  voice_farmer: 'Farmer',
  voice_ai_response: 'Answer',
  voice_placeholder: 'Type your farming question here...',
  voice_status: 'Helper Mode',
  voice_mode_suffix: 'Language',
  voice_context_title: 'Your Farm Details',
  voice_live_badge: 'Live AI Helper Connected',
  voice_demo_badge: 'Demo Mode Ready (Add API key in Vercel for custom AI answers)',
  voice_odia_unavailable: 'Odia voice output is not available on this phone/browser. Please read the Odia answer shown below.',
  voice_speak_btn: 'Listen',
  disease_title: 'Check Crop Leaf for Disease',
  disease_subtitle: 'Upload a clear photo of one crop leaf to check for disease and get safe treatment steps.',
  disease_upload: 'Tap here to choose a leaf photo',
  disease_browse: 'Choose Photo',
  disease_presets: 'Or Try Sample Leaf Photos',
  disease_download: 'Download Advice',
  disease_speak: 'Listen to Summary',
  disease_criteria: 'Tips for a Clear Photo',
  disease_awaiting: 'Waiting for Leaf Photo',
  disease_new_analysis: 'Check Another Leaf',
  disease_escalate_kvk: 'Send to KVK Expert',
  water_title: 'Water Plan (How Much Water Is Needed?)',
  water_subtitle: 'Enter your crop, field size, and expected rain to plan your weekly watering.',
  water_inputs: 'Give Your Field Details',
  water_crop: 'Which crop are you growing?',
  water_size: 'How big is your field? (Acres)',
  water_pool: 'How much water is available? (Liters)',
  water_rain: 'Expected rain in next 3 days',
  water_generate: 'Make My Water Plan',
  water_plan_title: 'Your Weekly Water Plan',
  water_conserved: 'Water You Can Save',
  water_elec_conserved: 'Electricity Saved',
  water_daily_chart: 'Daily Water Needed (Liters)',
  comm_title: 'Village Farm Alerts',
  comm_subtitle: 'See crop disease warnings shared by nearby farmers and warn your neighbors early.',
  comm_all: 'All Alerts',
  comm_high: 'Urgent Only',
  comm_report_btn: 'Share Disease Alert',
  comm_investigator: 'Selected Farm Alert',
  comm_stats: 'Village Network',
  twin_title: 'Mera Khet (My Field Overview)',
  twin_subtitle: 'See your crop stage, soil moisture, and next 3-day outlook in one place.',
  twin_timeline: 'Crop Growth Stage',
  twin_training: 'How Your Field Data Helps',
  twin_horizon: 'Next 3 Days Weather View',
  insights_title: 'Crop Risk Check',
  insights_subtitle: 'See possible risks to your crop and send serious issues to a KVK agriculture officer.',
  insights_recalc: 'Refresh Advice',
  settings_title: 'App Settings',
  settings_subtitle: 'Choose your language, sound volume, and theme.',
  settings_language: 'Choose Language',
  settings_dark_mode: 'Dark Theme (Off = Clean Bright White)',
  settings_iot_interval: 'Sensor Refresh Speed',
  settings_voice_vol: 'Voice Loudness',
  settings_alerts: 'Disease Warning Alerts',
  settings_reset: 'Reset Sample Data',
  settings_save: 'Save Settings',
  profile_title: 'My Details (Farmer Profile)',
  profile_subtitle: 'Update your name, crop, field size, and saved location.',
  profile_name: 'Your Name',
  profile_phone: 'Mobile Number',
  profile_crop: 'Main Crop',
  profile_farm_size: 'Field Size',
  profile_location: 'Saved Location',
  profile_save: 'Save My Details',
  notif_title: 'Important Alerts & Messages',
  notif_subtitle: 'Rain warnings, nearby disease alerts, and water saving reminders.',
  notif_archive: 'Clear All Alerts',
  notif_empty: 'No pending alerts right now.',
  weather_title: 'Weather Update',
  weather_subtitle: 'Check temperature, rain chance, and safe spray timing for your area.',
  weather_search: 'Search district name (e.g. Puri, Cuttack)...',
  weather_search_btn: 'Check',
  weather_5day: 'Next 5 Days Weather',
  schemes_title: 'Government Schemes (Sarkari Yojana)',
  schemes_subtitle: 'Check which farmer schemes fit your profile, then apply on official government portals.',
  schemes_search: 'Search scheme name...',
  schemes_apply: 'Check If I Can Apply',
  schemes_eligibility: 'Who Can Apply',
  schemes_official_note: 'We help you check details here; final forms are filled on official government websites.',
  schemes_open_portal: 'Go to Official Website',
  reports_title: 'Farm Reports',
  reports_subtitle: 'Download simple summaries of your water savings and crop health.',
  reports_generate: 'Make New Report',
  reports_download: 'Download',
  impact_title: 'My Farm Summary & Savings',
  impact_subtitle: 'See how much water, power, and crop loss you can save.',
  btn_back: 'Back to Home',
  btn_save: 'Save',
  btn_cancel: 'Cancel',
  btn_refresh: 'Refresh',
  lbl_status: 'Status',
  lbl_live: 'LIVE',
  lbl_optimal: 'GOOD',
  lbl_warning: 'ALERT'
};

const hi: Translations = {
  brand_subtitle: 'आपका आसान खेती साथी',
  nav_dashboard: 'मेरा खेती होम',
  nav_digital_twin: 'मेरा खेत',
  nav_ai_insights: 'फसल का खतरा',
  nav_disease: 'पत्ते की जांच',
  nav_voice: 'बोलिए और पूछिए',
  nav_community: 'गांव के खेती अलर्ट',
  nav_weather: 'मौसम की जानकारी',
  nav_water: 'पानी का प्लान',
  nav_impact: 'मेरी खेती की जानकारी',
  nav_notifications: 'जरूरी संदेश',
  nav_profile: 'मेरी जानकारी',
  nav_schemes: 'सरकारी योजना',
  nav_reports: 'खेती रिपोर्ट',
  nav_settings: 'सेटिंग्स',
  nav_core: 'मुख्य सेवाएं',
  nav_operations: 'खेत की देखभाल',
  nav_portal: 'मेरा खाता',
  sidebar_stream_label: 'खेत सेंसर अपडेट',
  sidebar_reset_title: 'डेमो डेटा रीसेट करें',
  sidebar_sign_out: 'बाहर निकलें (लॉग आउट)',
  hdr_search_placeholder: 'फसल सलाह, पानी का प्लान, योजना खोजें...',
  hdr_live_stream: 'अपडेट चालू है',
  hdr_resume_stream: 'अपडेट चालू करें',
  hdr_alerts_title: 'जरूरी सूचनाएं',
  hdr_no_warnings: 'अभी कोई नई चेतावनी नहीं है।',
  hdr_enter_alerts: 'सभी संदेश देखें',
  hdr_signed_in_as: 'लॉगिन नाम',
  hdr_account_settings: 'ऐप सेटिंग्स',
  hdr_light_mode: 'सफेद साफ थीम चुनें',
  hdr_dark_mode: 'डार्क थीम चुनें',
  loc_title: 'आपकी जगह',
  loc_why_text: 'अपने इलाके का सही मौसम, गांव के फसल अलर्ट और राज्य की योजनाएं देखने के लिए अपनी जगह चुनें।',
  loc_allow_gps: 'मेरी अभी की जगह पता करें',
  loc_refresh: 'जगह ताज़ा करें',
  loc_change: 'जगह बदलें',
  loc_manual_title: 'अपना गांव / शहर चुनें',
  loc_detecting: 'आपकी जगह खोजी जा रही है...',
  loc_denied_msg: 'लोकेशन अनुमति बंद है। कृपया नीचे से अपना गांव या शहर चुनें।',
  loc_unavailable_msg: 'अभी GPS से जगह नहीं मिल सकी। कृपया नीचे से अपना गांव या शहर चुनें।',
  loc_state: 'राज्य',
  loc_district: 'जिला',
  loc_block: 'ब्लॉक / तहसील',
  loc_village: 'गांव / शहर',
  loc_village_placeholder: 'अपने गांव या शहर का नाम लिखें',
  loc_save_btn: 'जगह सेव करें',
  land_badge: 'आसान खेती साथी · English · हिन्दी · ଓଡ଼ିଆ',
  land_hero_title: 'नमस्ते किसान भाई!',
  land_hero_subtitle: 'आपकी खेती में हम आपकी मदद करेंगे।',
  land_hero_desc: 'फसल की जानकारी, पानी का प्लान, गांव के अलर्ट और सरकारी योजना – सब एक आसान जगह पर।',
  land_cta_start: 'मेरा खेती ऐप खोलें',
  land_cta_explore: 'सुविधाएं देखें',
  land_features_title: 'किसान अलर्ट 360° आपकी कैसे मदद करता है',
  land_features_subtitle: 'सरल शब्दों में, आपकी अपनी भाषा में रोज़ की खेती के लिए मददगार।',
  dash_title: 'नमस्ते',
  dash_subtitle: 'आज आपके खेत की ताज़ा जानकारी यहां है',
  dash_twin_active: 'खेत मददगार चालू',
  dash_crop_stage: 'फसल की अवस्था',
  dash_soil_health: 'मिट्टी की हालत',
  dash_next_run: 'अगली सिंचाई',
  dash_vitality_score: 'फसल स्वास्थ्य स्कोर',
  dash_excel_growth: 'फसल अच्छी बढ़ रही है',
  dash_resource_deficit: 'ध्यान देने की जरूरत',
  dash_gemini_advisory: 'आज की सलाह',
  dash_confidence: 'भरोसा',
  dash_risk_level: 'खतरा',
  dash_apply_action: 'पानी का प्लान खोलें',
  dash_report_outcome: 'आपने क्या किया, बताएं',
  dash_telemetry_section: 'खेत का आज का हाल (नमूना डेटा)',
  dash_receiving_stream: 'अपडेट चालू',
  dash_soil_moisture: 'मिट्टी की नमी',
  dash_temperature: 'तापमान',
  dash_humidity: 'हवा में नमी',
  dash_solar_light: 'धूप',
  dash_health: 'स्वास्थ्य स्कोर',
  dash_nitrogen: 'नाइट्रोजन (N)',
  dash_water_level: 'पानी की टंकी',
  dash_rain_prob: 'बारिश की संभावना',
  dash_wind_speed: 'हवा की रफ्तार',
  dash_air_quality: 'हवा की शुद्धता',
  dash_ai_advisory: 'खेती सलाह',
  dash_crop_intel: 'खेत की मुख्य बातें',
  dash_realtime_pred: 'आज अपडेटेड',
  dash_disease_risk: 'रोग का खतरा',
  dash_diagnose_leaf: 'पत्ते की फोटो जांचें',
  dash_yield_pred: 'अनुमानित उपज',
  dash_view_yield: 'विवरण देखें',
  dash_water_saved: 'पानी की बचत',
  dash_open_budget: 'पानी का प्लान',
  dash_electricity: 'बिजली की बचत',
  dash_analytics: 'रिपोर्ट देखें',
  dash_carbon: 'स्वच्छ हवा बचत',
  dash_eco_report: 'प्रभाव देखें',
  dash_ai_conf: 'सलाह का भरोसा',
  dash_ml_arch: 'ऐप कैसे काम करता है',
  dash_twin_sandbox: 'मेरा खेत दृश्य',
  dash_active_sim: 'नमूना दृश्य',
  dash_enter_twin: 'मेरा खेत खोलें',
  dash_quick_commands: 'जल्दी काम शुरू करें',
  dash_cmd_upload: 'पत्ते की जांच करें',
  dash_cmd_voice: 'बोलिए और पूछिए',
  dash_cmd_water: 'पानी का प्लान',
  dash_cmd_map: 'गांव के अलर्ट',
  dash_cmd_report: 'रिपोर्ट बनाएं',
  dash_cmd_export: 'रिपोर्ट डाउनलोड',
  dash_cmd_register: 'नया खेत जोड़ें',
  dash_cmd_alerts: 'जरूरी संदेश',
  dash_analytics_panel: 'खेत के चार्ट',
  dash_charts_title: 'साप्ताहिक नमी, पानी और फसल की स्थिति',
  dash_regional_alerts: 'आसपास के गांव की खबरें',
  dash_access_intel: 'गांव का अलर्ट नक्शा खोलें',
  dash_radius_map: 'आसपास के अलर्ट क्षेत्र',
  dash_maximize_map: 'पूरा नक्शा देखें',
  dash_timeline: 'हाल के खेती काम',
  dash_notif_center: 'ताज़ा अलर्ट',
  dash_review_alerts: 'सभी अलर्ट देखें',
  dash_yield: 'फसल बढ़त',
  voice_title: 'बोलिए और पूछिए (आवाज़ मददगार)',
  voice_subtitle: 'माइक पर क्लिक करें और अपना सवाल हिंदी, अंग्रेज़ी या ओड़िया में बोलें।',
  voice_listening: 'सुन रहा है... कृपया अब बोलें',
  voice_processing: 'आपका जवाब तैयार हो रहा है...',
  voice_click_mic: 'माइक पर क्लिक करें और अपना सवाल बोलिए',
  voice_presets: 'आसान सवाल चुनें',
  voice_farmer: 'किसान',
  voice_ai_response: 'जवाब',
  voice_placeholder: 'यहां अपनी खेती का सवाल लिखें...',
  voice_status: 'भाषा मोड',
  voice_mode_suffix: 'मोड',
  voice_context_title: 'आपके खेत की जानकारी',
  voice_live_badge: 'लाइव AI मददगार जुड़ा है',
  voice_demo_badge: 'डेमो मोड चालू है (लाइव AI के लिए Vercel में API key जोड़ें)',
  voice_odia_unavailable: 'इस फोन/ब्राउज़र में ओड़िया आवाज़ उपलब्ध नहीं है। कृपया नीचे लिखा ओड़िया जवाब पढ़ें।',
  voice_speak_btn: 'सुनें',
  disease_title: 'पत्ते की जांच (फसल रोग पहचान)',
  disease_subtitle: 'अपनी फसल के एक पत्ते की साफ फोटो डालें और रोग व सही इलाज जानें।',
  disease_upload: 'पत्ते की फोटो चुनने के लिए यहां दबाएं',
  disease_browse: 'फोटो चुनें',
  disease_presets: 'या नमूना पत्ते से जांच कर देखें',
  disease_download: 'सलाह डाउनलोड करें',
  disease_speak: 'आवाज़ में सुनें',
  disease_criteria: 'साफ फोटो के आसान नियम',
  disease_awaiting: 'पत्ते की फोटो का इंतज़ार है',
  disease_new_analysis: 'दूसरा पत्ता जांचें',
  disease_escalate_kvk: 'KVK विशेषज्ञ को भेजें',
  water_title: 'पानी का प्लान (कितना पानी चाहिए?)',
  water_subtitle: 'अपनी फसल, खेत के आकार और बारिश की उम्मीद के हिसाब से सिंचाई का प्लान बनाएं।',
  water_inputs: 'अपनी फसल की जानकारी दें',
  water_crop: 'आप कौन सी फसल उगा रहे हैं?',
  water_size: 'आपके खेत का आकार कितना है? (एकड़)',
  water_pool: 'आपके खेत में पानी की सुविधा कितनी है? (लीटर)',
  water_rain: 'अगले 3 दिनों में बारिश की उम्मीद',
  water_generate: 'सिंचाई प्लान बनाएं',
  water_plan_title: 'आपका साप्ताहिक पानी का प्लान',
  water_conserved: 'इतना पानी बचेगा',
  water_elec_conserved: 'बिजली की बचत',
  water_daily_chart: 'रोज़ कितना पानी चाहिए (लीटर)',
  comm_title: 'गांव के खेती अलर्ट',
  comm_subtitle: 'आसपास के किसानों द्वारा भेजे गए फसल रोग अलर्ट देखें और अपने पड़ोसियों को सतर्क करें।',
  comm_all: 'सभी अलर्ट',
  comm_high: 'जरूरी अलर्ट',
  comm_report_btn: 'रोग की सूचना दें',
  comm_investigator: 'चुना गया खेत अलर्ट',
  comm_stats: 'गांव के जुड़े किसान',
  twin_title: 'मेरा खेत (पूरी स्थिति)',
  twin_subtitle: 'अपनी फसल की अवस्था, मिट्टी की नमी और अगले 3 दिनों का अनुमान एक जगह देखें।',
  twin_timeline: 'फसल बढ़ने की अवस्था',
  twin_training: 'आपकी जानकारी से बेहतर सलाह',
  twin_horizon: 'अगले 3 दिनों का मौसम',
  insights_title: 'फसल का खतरा',
  insights_subtitle: 'अपनी फसल में होने वाले संभावित खतरे देखें और जरूरत हो तो KVK अधिकारी से सलाह लें।',
  insights_recalc: 'सलाह ताज़ा करें',
  settings_title: 'ऐप सेटिंग्स',
  settings_subtitle: 'अपनी भाषा, आवाज़ और स्क्रीन का रंग चुनें।',
  settings_language: 'अपनी भाषा चुनें',
  settings_dark_mode: 'डार्क थीम (बंद = साफ सफेद थीम)',
  settings_iot_interval: 'डेटा अपडेट समय',
  settings_voice_vol: 'आवाज़ की तेज़ी',
  settings_alerts: 'रोग चेतावनी अलर्ट',
  settings_reset: 'नमूना डेटा रीसेट करें',
  settings_save: 'सेटिंग्स सेव करें',
  profile_title: 'मेरी जानकारी',
  profile_subtitle: 'अपना नाम, मुख्य फसल, खेत का आकार और जगह बदलें या सेव करें।',
  profile_name: 'आपका नाम',
  profile_phone: 'मोबाइल नंबर',
  profile_crop: 'मुख्य फसल',
  profile_farm_size: 'खेत का आकार',
  profile_location: 'आपकी जगह',
  profile_save: 'जानकारी सेव करें',
  notif_title: 'जरूरी संदेश और अलर्ट',
  notif_subtitle: 'बारिश की सूचना, आसपास के रोग अलर्ट और पानी बचाने की याद।',
  notif_archive: 'सभी संदेश साफ करें',
  notif_empty: 'अभी कोई बाकी संदेश नहीं है।',
  weather_title: 'मौसम की जानकारी',
  weather_subtitle: 'अपने जिले का तापमान, बारिश और दवा छिड़काव का सही समय देखें।',
  weather_search: 'जिले का नाम लिखें (जैसे Puri, Cuttack)...',
  weather_search_btn: 'देखें',
  weather_5day: 'अगले 5 दिनों का मौसम',
  schemes_title: 'सरकारी योजना',
  schemes_subtitle: 'जांचें कि आपके लिए कौन-सी सरकारी योजना सही है और आधिकारिक वेबसाइट पर आवेदन करें।',
  schemes_search: 'योजना का नाम खोजें...',
  schemes_apply: 'पात्रता जांचें',
  schemes_eligibility: 'कौन आवेदन कर सकता है',
  schemes_official_note: 'हम यहां जानकारी समझने में मदद करते हैं; आवेदन हमेशा आधिकारिक सरकारी वेबसाइट पर होता है।',
  schemes_open_portal: 'आधिकारिक वेबसाइट खोलें',
  reports_title: 'खेती रिपोर्ट',
  reports_subtitle: 'पानी की बचत और फसल सेहत की आसान रिपोर्ट डाउनलोड करें।',
  reports_generate: 'नई रिपोर्ट बनाएं',
  reports_download: 'डाउनलोड',
  impact_title: 'मेरी खेती की जानकारी और बचत',
  impact_subtitle: 'देखें कि सही समय पर सिंचाई और देखभाल से कितनी बचत हो रही है।',
  btn_back: 'होम पर वापस जाएं',
  btn_save: 'सेव करें',
  btn_cancel: 'बंद करें',
  btn_refresh: 'ताज़ा करें',
  lbl_status: 'स्थिति',
  lbl_live: 'चालू',
  lbl_optimal: 'अच्छा',
  lbl_warning: 'सावधान'
};

const od: Translations = {
  brand_subtitle: 'ଆପଣଙ୍କ ସରଳ ଚାଷ ସାଥୀ',
  nav_dashboard: 'ମୋ ଚାଷ ହୋମ୍',
  nav_digital_twin: 'ମୋ ଜମି',
  nav_ai_insights: 'ଫସଲର ବିପଦ',
  nav_disease: 'ପତ୍ର ପରୀକ୍ଷା',
  nav_voice: 'କୁହନ୍ତୁ ଏବଂ ପଚାରନ୍ତୁ',
  nav_community: 'ଗାଁର ଚାଷ ସୂଚନା',
  nav_weather: 'ପାଗ ସୂଚନା',
  nav_water: 'ପାଣି ଯୋଜନା',
  nav_impact: 'ମୋ ଚାଷର ତଥ୍ୟ',
  nav_notifications: 'ଜରୁରୀ ସୂଚନା',
  nav_profile: 'ମୋର ତଥ୍ୟ',
  nav_schemes: 'ସରକାରୀ ଯୋଜନା',
  nav_reports: 'ଚାଷ ରିପୋର୍ଟ',
  nav_settings: 'ଆପ୍ ସେଟିଂ',
  nav_core: 'ମୁଖ୍ୟ ସେବା',
  nav_operations: 'ଜମି ଯତ୍ନ',
  nav_portal: 'ମୋ ଖାତା',
  sidebar_stream_label: 'ଜମି ସେନ୍ସର ସୂଚନା',
  sidebar_reset_title: 'ଡେମୋ ତଥ୍ୟ ରିସେଟ୍ କରନ୍ତୁ',
  sidebar_sign_out: 'ବାହାରକୁ ଯାଆନ୍ତୁ',
  hdr_search_placeholder: 'ଫସଲ, ପାଣି ଯୋଜନା, ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ...',
  hdr_live_stream: 'ସୂଚନା ଚାଲୁ ଅଛି',
  hdr_resume_stream: 'ସୂଚନା ଚାଲୁ କରନ୍ତୁ',
  hdr_alerts_title: 'ଜରୁରୀ ସୂଚନା',
  hdr_no_warnings: 'ବର୍ତ୍ତମାନ କୌଣସି ନୂଆ ସତର୍କତା ନାହିଁ।',
  hdr_enter_alerts: 'ସବୁ ସୂଚନା ଦେଖନ୍ତୁ',
  hdr_signed_in_as: 'ଲଗଇନ୍ ନାମ',
  hdr_account_settings: 'ଆପ୍ ସେଟିଂ',
  hdr_light_mode: 'ଧଳା ସଫା ଥିମ୍',
  hdr_dark_mode: 'ଡାର୍କ ଥିମ୍',
  loc_title: 'ଆପଣଙ୍କ ସ୍ଥାନ',
  loc_why_text: 'ଆପଣଙ୍କ ଅଞ୍ଚଳର ସଠିକ୍ ପାଗ, ଗାଁର ଫସଲ ସତର୍କତା ଏବଂ ସରକାରୀ ଯୋଜନା ଦେଖିବା ପାଇଁ ଆପଣଙ୍କ ସ୍ଥାନ ବାଛନ୍ତୁ।',
  loc_allow_gps: 'ମୋର ବର୍ତ୍ତମାନ ସ୍ଥାନ ଚିହ୍ନଟ କରନ୍ତୁ',
  loc_refresh: 'ସ୍ଥାନ ସତେଜ କରନ୍ତୁ',
  loc_change: 'ସ୍ଥାନ ବଦଳାନ୍ତୁ',
  loc_manual_title: 'ଆପଣଙ୍କ ଗାଁ / ସହର ବାଛନ୍ତୁ',
  loc_detecting: 'ଆପଣଙ୍କ ସ୍ଥାନ ଖୋଜା ଚାଲିଛି...',
  loc_denied_msg: 'ଲୋକେସନ୍ ଅନୁମତି ବନ୍ଦ ଅଛି। ଦୟାକରି ତଳୁ ଆପଣଙ୍କ ଗାଁ ବା ସହର ବାଛନ୍ତୁ।',
  loc_unavailable_msg: 'ଏବେ GPS ରୁ ସ୍ଥାନ ମିଳିପାରିଲା ନାହିଁ। ଦୟାକରି ତଳୁ ଆପଣଙ୍କ ଗାଁ ବା ସହର ବାଛନ୍ତୁ।',
  loc_state: 'ରାଜ୍ୟ',
  loc_district: 'ଜିଲ୍ଲା',
  loc_block: 'ବ୍ଲକ',
  loc_village: 'ଗାଁ / ସହର',
  loc_village_placeholder: 'ଆପଣଙ୍କ ଗାଁ ବା ସହରର ନାମ ଲେଖନ୍ତୁ',
  loc_save_btn: 'ସ୍ଥାନ ସେଭ୍ କରନ୍ତୁ',
  land_badge: 'ସରଳ ଚାଷ ସାଥୀ · English · हिन्दी · ଓଡ଼ିଆ',
  land_hero_title: 'ନମସ୍କାର ଚାଷୀ ଭାଇ!',
  land_hero_subtitle: 'ଆପଣଙ୍କ ଚାଷ କାମରେ ଆମେ ସାହାଯ୍ୟ କରିବୁ।',
  land_hero_desc: 'ଫସଲ ଯତ୍ନ, ପାଣି ଯୋଜନା, ଗାଁର ରୋଗ ସତର୍କତା ଏବଂ ସରକାରୀ ଯୋଜନା – ସବୁ ସହଜ ଭାଷାରେ ଗୋଟିଏ ଜାଗାରେ।',
  land_cta_start: 'ମୋ ଚାଷ ଆପ୍ ଖୋଲନ୍ତୁ',
  land_cta_explore: 'ସୁବିଧା ଦେଖନ୍ତୁ',
  land_features_title: 'କିସାନ ଆଲର୍ଟ 360° ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରେ',
  land_features_subtitle: 'ସାଧାରଣ ଚାଷୀଙ୍କ ପାଇଁ ନିଜ ଭାଷାରେ ସହଜ ଉପକରଣ।',
  dash_title: 'ନମସ୍କାର',
  dash_subtitle: 'ଆଜି ଆପଣଙ୍କ ଜମିର ସହଜ ସୂଚନା ଏଠାରେ ଅଛି',
  dash_twin_active: 'ଚାଷ ସାଥୀ ସକ୍ରିୟ',
  dash_crop_stage: 'ଫସଲ ଅବସ୍ଥା',
  dash_soil_health: 'ମାଟିର ଅବସ୍ଥା',
  dash_next_run: 'ପରବର୍ତ୍ତୀ ପାଣି',
  dash_vitality_score: 'ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର',
  dash_excel_growth: 'ଫସଲ ଭଲ ବଢ଼ୁଛି',
  dash_resource_deficit: 'ଯତ୍ନ ଦରକାର',
  dash_gemini_advisory: 'ଆଜିର ପରାମର୍ଶ',
  dash_confidence: 'ସଠିକତା',
  dash_risk_level: 'ବିପଦ',
  dash_apply_action: 'ପାଣି ଯୋଜନା ଖୋଲନ୍ତୁ',
  dash_report_outcome: 'ଆପଣ କଣ କଲେ ଜଣାନ୍ତୁ',
  dash_telemetry_section: 'ଆଜିର ଜମି ଅବସ୍ଥା (ନମୁନା ତଥ୍ୟ)',
  dash_receiving_stream: 'ଚାଲୁ ଅଛି',
  dash_soil_moisture: 'ମାଟିର ଓଦାପଣ',
  dash_temperature: 'ତାପମାତ୍ରା',
  dash_humidity: 'ବାୟୁ ଆର୍ଦ୍ରତା',
  dash_solar_light: 'ଖରା',
  dash_health: 'ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର',
  dash_nitrogen: 'ନାଇଟ୍ରୋଜେନ୍ (N)',
  dash_water_level: 'ପାଣି ଟ୍ୟାଙ୍କି',
  dash_rain_prob: 'ବର୍ଷା ସମ୍ଭାବନା',
  dash_wind_speed: 'ପବନ ବେଗ',
  dash_air_quality: 'ବାୟୁ ଗୁଣବତ୍ତା',
  dash_ai_advisory: 'ଚାଷ ପରାମର୍ଶ',
  dash_crop_intel: 'ଜମିର ମୁଖ୍ୟ ସୂଚନା',
  dash_realtime_pred: 'ଆଜି ଅପଡେଟ୍',
  dash_disease_risk: 'ରୋଗ ବିପଦ',
  dash_diagnose_leaf: 'ପତ୍ର ଫଟୋ ଯାଞ୍ଚ କରନ୍ତୁ',
  dash_yield_pred: 'ଆଶାକରାଯାଉଥିବା ଅମଳ',
  dash_view_yield: 'ବିବରଣୀ ଦେଖନ୍ତୁ',
  dash_water_saved: 'ପାଣି ସଞ୍ଚୟ',
  dash_open_budget: 'ପାଣି ଯୋଜନା',
  dash_electricity: 'ବିଦ୍ୟୁତ ସଞ୍ଚୟ',
  dash_analytics: 'ରିପୋର୍ଟ ଦେଖନ୍ତୁ',
  dash_carbon: 'ପରିବେଶ ସୁରକ୍ଷା',
  dash_eco_report: 'ପ୍ରଭାବ ଦେଖନ୍ତୁ',
  dash_ai_conf: 'ପରାମର୍ଶ ସଠିକତା',
  dash_ml_arch: 'ଆପ୍ କିପରି କାମ କରେ',
  dash_twin_sandbox: 'ମୋ ଜମି ଦୃଶ୍ୟ',
  dash_active_sim: 'ନମୁନା ଦୃଶ୍ୟ',
  dash_enter_twin: 'ମୋ ଜମି ଖୋଲନ୍ତୁ',
  dash_quick_commands: 'ଶୀଘ୍ର କାମ ଆରମ୍ଭ କରନ୍ତୁ',
  dash_cmd_upload: 'ପତ୍ର ପରୀକ୍ଷା କରନ୍ତୁ',
  dash_cmd_voice: 'କୁହନ୍ତୁ ଏବଂ ପଚାରନ୍ତୁ',
  dash_cmd_water: 'ପାଣି ଯୋଜନା',
  dash_cmd_map: 'ଗାଁ ସୂଚନା',
  dash_cmd_report: 'ରିପୋର୍ଟ ତିଆରି',
  dash_cmd_export: 'ରିପୋର୍ଟ ଡାଉନଲୋଡ୍',
  dash_cmd_register: 'ନୂଆ ଜମି ଯୋଡ଼ନ୍ତୁ',
  dash_cmd_alerts: 'ଜରୁରୀ ସୂଚନା',
  dash_analytics_panel: 'ଜମି ଚାର୍ଟ',
  dash_charts_title: 'ସାପ୍ତାହିକ ମାଟି ଓଦାପଣ, ପାଣି ଏବଂ ଫସଲ ସ୍ଥିତି',
  dash_regional_alerts: 'ପାଖ ଗାଁର ଚାଷ ଖବର',
  dash_access_intel: 'ଗାଁ ସତର୍କତା ମାନଚିତ୍ର ଖୋଲନ୍ତୁ',
  dash_radius_map: 'ପାଖ ଅଞ୍ଚଳର ସତର୍କତା',
  dash_maximize_map: 'ପୂରା ମାନଚିତ୍ର ଦେଖନ୍ତୁ',
  dash_timeline: 'ନିକଟରେ ହୋଇଥିବା କାମ',
  dash_notif_center: 'ନୂଆ ସୂଚନା',
  dash_review_alerts: 'ସବୁ ସୂଚନା ଦେଖନ୍ତୁ',
  dash_yield: 'ଅମଳ ବୃଦ୍ଧି',
  voice_title: 'କୁହନ୍ତୁ ଏବଂ ପଚାରନ୍ତୁ (ଭଏସ୍ ସାଥୀ)',
  voice_subtitle: 'ମାଇକ୍ ଦବାନ୍ତୁ ଏବଂ ଓଡ଼ିଆ, ହିନ୍ଦୀ କିମ୍ବା ଇଂରାଜୀରେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।',
  voice_listening: 'ଶୁଣୁଛି... ଦୟାକରି ଏବେ କୁହନ୍ତୁ',
  voice_processing: 'ଆପଣଙ୍କ ଉତ୍ତର ପ୍ରସ୍ତୁତ ହେଉଛି...',
  voice_click_mic: 'ମାଇକ୍ ଉପରେ ଦବାନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ପ୍ରଶ୍ନ କୁହନ୍ତୁ',
  voice_presets: 'ସହଜ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ',
  voice_farmer: 'ଚାଷୀ',
  voice_ai_response: 'ଉତ୍ତର',
  voice_placeholder: 'ଏଠାରେ ଆପଣଙ୍କ ଚାଷ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ...',
  voice_status: 'ଭାଷା ମୋଡ୍',
  voice_mode_suffix: 'ମୋଡ୍',
  voice_context_title: 'ଆପଣଙ୍କ ଜମିର ତଥ୍ୟ',
  voice_live_badge: 'ଲାଇଭ୍ AI ସାଥୀ ଯୋଡ଼ି ହୋଇଛି',
  voice_demo_badge: 'ଡେମୋ ମୋଡ୍ ଚାଲୁ ଅଛି (ଲାଇଭ୍ AI ପାଇଁ Vercel ରେ API key ଦିଅନ୍ତୁ)',
  voice_odia_unavailable: 'ଆପଣଙ୍କ ବ୍ରାଉଜର୍ କିମ୍ବା ଫୋନ୍‌ରେ ଓଡ଼ିଆ ଭଏସ୍ ଉପଲବ୍ଧ ନାହିଁ। ଦୟାକରି ତଳେ ଥିବା ଓଡ଼ିଆ ଉତ୍ତର ପଢ଼ନ୍ତୁ।',
  voice_speak_btn: 'ଶୁଣନ୍ତୁ',
  disease_title: 'ପତ୍ର ପରୀକ୍ଷା (ରୋଗ ଚିହ୍ନଟ)',
  disease_subtitle: 'ଫସଲର ଗୋଟିଏ ପତ୍ରର ସଫା ଫଟୋ ଦିଅନ୍ତୁ ଏବଂ ରୋଗ ଓ ସହଜ ଉପଚାର ଜାଣନ୍ତୁ।',
  disease_upload: 'ପତ୍ର ଫଟୋ ବାଛିବା ପାଇଁ ଏଠାରେ ଦବାନ୍ତୁ',
  disease_browse: 'ଫଟୋ ବାଛନ୍ତୁ',
  disease_presets: 'କିମ୍ବା ନମୁନା ପତ୍ର ଫଟୋ ପରୀକ୍ଷା କରନ୍ତୁ',
  disease_download: 'ପରାମର୍ଶ ଡାଉନଲୋଡ୍',
  disease_speak: 'ଶୁଣନ୍ତୁ',
  disease_criteria: 'ସଫା ଫଟୋ ପାଇଁ ସହଜ ନିୟମ',
  disease_awaiting: 'ପତ୍ର ଫଟୋ ଅପେକ୍ଷାରେ',
  disease_new_analysis: 'ଆଉ ଏକ ପତ୍ର ପରୀକ୍ଷା କରନ୍ତୁ',
  disease_escalate_kvk: 'KVK ବିଶେଷଜ୍ଞଙ୍କୁ ପଠାନ୍ତୁ',
  water_title: 'ପାଣି ଯୋଜନା (କେତେ ପାଣି ଦରକାର?)',
  water_subtitle: 'ଫସଲ, ଜମି ଆକାର ଏବଂ ବର୍ଷା ଅନୁମାନ ଅନୁସାରେ ସାପ୍ତାହିକ ପାଣି ଯୋଜନା ତିଆରି କରନ୍ତୁ।',
  water_inputs: 'ଆପଣଙ୍କ ଜମିର ତଥ୍ୟ ଦିଅନ୍ତୁ',
  water_crop: 'ଆପଣ କେଉଁ ଫସଲ ଚାଷ କରୁଛନ୍ତି?',
  water_size: 'ଜମିର ଆକାର କେତେ? (ଏକର)',
  water_pool: 'କେତେ ପାଣି ଉପଲବ୍ଧ ଅଛି? (ଲିଟର)',
  water_rain: 'ଆଗାମୀ ୩ ଦିନରେ ବର୍ଷା ଆଶା',
  water_generate: 'ପାଣି ଯୋଜନା ତିଆରି କରନ୍ତୁ',
  water_plan_title: 'ଆପଣଙ୍କ ସାପ୍ତାହିକ ପାଣି ଯୋଜନା',
  water_conserved: 'ଏତିକି ପାଣି ବଞ୍ଚିବ',
  water_elec_conserved: 'ବିଦ୍ୟୁତ ସଞ୍ଚୟ',
  water_daily_chart: 'ଦୈନିକ ଆବଶ୍ୟକ ପାଣି (ଲିଟର)',
  comm_title: 'ଗାଁର ଚାଷ ସୂଚନା',
  comm_subtitle: 'ପାଖ ଚାଷୀ ଭାଇମାନେ ପଠାଇଥିବା ଫସଲ ରୋଗ ସତର୍କତା ଦେଖନ୍ତୁ ଏବଂ ଅନ୍ୟମାନଙ୍କୁ ସତର୍କ କରନ୍ତୁ।',
  comm_all: 'ସବୁ ସୂଚନା',
  comm_high: 'ଜରୁରୀ ସତର୍କତା',
  comm_report_btn: 'ରୋଗ ସୂଚନା ଦିଅନ୍ତୁ',
  comm_investigator: 'ବଛାଯାଇଥିବା ଜମି ସୂଚନା',
  comm_stats: 'ଗାଁର ଚାଷୀ ନେଟୱର୍କ',
  twin_title: 'ମୋ ଜମି (ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ)',
  twin_subtitle: 'ଆପଣଙ୍କ ଫସଲର ଅବସ୍ଥା, ମାଟିର ଓଦାପଣ ଏବଂ ଆଗାମୀ ୩ ଦିନର ପାଗ ଗୋଟିଏ ଜାଗାରେ ଦେଖନ୍ତୁ।',
  twin_timeline: 'ଫସଲ ବୃଦ୍ଧି ଅବସ୍ଥା',
  twin_training: 'ଆପଣଙ୍କ ତଥ୍ୟରୁ ଉନ୍ନତ ପରାମର୍ଶ',
  twin_horizon: 'ଆଗାମୀ ୩ ଦିନର ପାଗ',
  insights_title: 'ଫସଲର ବିପଦ ଯାଞ୍ଚ',
  insights_subtitle: 'ଫସଲରେ ଥିବା ବିପଦ ଦେଖନ୍ତୁ ଏବଂ ଆବଶ୍ୟକ ହେଲେ KVK ଅଧିକାରୀଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
  insights_recalc: 'ପରାମର୍ଶ ସତେଜ କରନ୍ତୁ',
  settings_title: 'ଆପ୍ ସେଟିଂ',
  settings_subtitle: 'ଆପଣଙ୍କ ଭାଷା, ଶବ୍ଦ ଏବଂ ଥିମ୍ ବାଛନ୍ତୁ।',
  settings_language: 'ଭାଷା ବାଛନ୍ତୁ',
  settings_dark_mode: 'ଡାର୍କ ଥିମ୍ (ବନ୍ଦ = ସଫା ଧଳା ଥିମ୍)',
  settings_iot_interval: 'ତଥ୍ୟ ସତେଜ ସମୟ',
  settings_voice_vol: 'ଶବ୍ଦ ମାତ୍ରା',
  settings_alerts: 'ରୋଗ ସତର୍କତା ସୂଚନା',
  settings_reset: 'ନମୁନା ତଥ୍ୟ ରିସେଟ୍ କରନ୍ତୁ',
  settings_save: 'ସେଟିଂ ସେଭ୍ କରନ୍ତୁ',
  profile_title: 'ମୋର ତଥ୍ୟ',
  profile_subtitle: 'ଆପଣଙ୍କ ନାମ, ଫସଲ, ଜମି ଆକାର ଏବଂ ସ୍ଥାନ ସେଭ୍ ବା ବଦଳାନ୍ତୁ।',
  profile_name: 'ଆପଣଙ୍କ ନାମ',
  profile_phone: 'ମୋବାଇଲ ନମ୍ବର',
  profile_crop: 'ମୁଖ୍ୟ ଫସଲ',
  profile_farm_size: 'ଜମି ଆକାର',
  profile_location: 'ଆପଣଙ୍କ ସ୍ଥାନ',
  profile_save: 'ତଥ୍ୟ ସେଭ୍ କରନ୍ତୁ',
  notif_title: 'ଜରୁରୀ ସୂଚନା ଏବଂ ସନ୍ଦେଶ',
  notif_subtitle: 'ବର୍ଷା ସୂଚନା, ପାଖ ଗାଁର ରୋଗ ସତର୍କତା ଏବଂ ପାଣି ବଞ୍ଚାଇବା ପରାମର୍ଶ।',
  notif_archive: 'ସବୁ ସୂଚନା ସଫା କରନ୍ତୁ',
  notif_empty: 'ବର୍ତ୍ତମାନ କୌଣସି ବାକି ସୂଚନା ନାହିଁ।',
  weather_title: 'ପାଗ ସୂଚନା',
  weather_subtitle: 'ଆପଣଙ୍କ ଜିଲ୍ଲାର ତାପମାତ୍ରା, ବର୍ଷା ଏବଂ ଔଷଧ ସ୍ପ୍ରେ କରିବାର ସଠିକ୍ ସମୟ ଦେଖନ୍ତୁ।',
  weather_search: 'ଜିଲ୍ଲା ନାମ ଲେଖନ୍ତୁ (ଯେପରି Puri, Cuttack)...',
  weather_search_btn: 'ଦେଖନ୍ତୁ',
  weather_5day: 'ଆଗାମୀ ୫ ଦିନର ପାଗ',
  schemes_title: 'ସରକାରୀ ଯୋଜନା',
  schemes_subtitle: 'ଆପଣଙ୍କ ପାଇଁ କେଉଁ ସରକାରୀ ଯୋଜନା ଉପଯୋଗୀ ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ସରକାରୀ ୱେବସାଇଟରେ ଆବେଦନ କରନ୍ତୁ।',
  schemes_search: 'ଯୋଜନା ଖୋଜନ୍ତୁ...',
  schemes_apply: 'ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ',
  schemes_eligibility: 'କିଏ ଆବେଦନ କରିପାରିବେ',
  schemes_official_note: 'ଆମେ ଏଠାରେ ସହଜରେ ବୁଝିବାରେ ସାହାଯ୍ୟ କରୁ; ଆବେଦନ ସରକାରୀ ୱେବସାଇଟରେ ହୁଏ।',
  schemes_open_portal: 'ସରକାରୀ ୱେବସାଇଟ୍ ଖୋଲନ୍ତୁ',
  reports_title: 'ଚାଷ ରିପୋର୍ଟ',
  reports_subtitle: 'ପାଣି ସଞ୍ଚୟ ଏବଂ ଫସଲ ସ୍ୱାସ୍ଥ୍ୟର ସହଜ ରିପୋର୍ଟ ଡାଉନଲୋଡ୍ କରନ୍ତୁ।',
  reports_generate: 'ନୂଆ ରିପୋର୍ଟ ତିଆରି କରନ୍ତୁ',
  reports_download: 'ଡାଉନଲୋଡ୍',
  impact_title: 'ମୋ ଚାଷର ତଥ୍ୟ ଏବଂ ସଞ୍ଚୟ',
  impact_subtitle: 'ସଠିକ୍ ସମୟରେ ପାଣି ଓ ଯତ୍ନ ଦ୍ୱାରା କେତେ ସଞ୍ଚୟ ହେଉଛି ଦେଖନ୍ତୁ।',
  btn_back: 'ହୋମ୍ କୁ ଫେରନ୍ତୁ',
  btn_save: 'ସେଭ୍ କରନ୍ତୁ',
  btn_cancel: 'ବନ୍ଦ କରନ୍ତୁ',
  btn_refresh: 'ସତେଜ କରନ୍ତୁ',
  lbl_status: 'ସ୍ଥିତି',
  lbl_live: 'ଲାଇଭ୍',
  lbl_optimal: 'ଭଲ',
  lbl_warning: 'ସତର୍କ'
};

export const allTranslations: Record<Language, Translations> = { English: en, Hindi: hi, Odia: od };

export function useTranslations(lang: Language): Translations {
  return allTranslations[lang] ?? en;
}

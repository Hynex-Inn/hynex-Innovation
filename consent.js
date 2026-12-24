(function () {

    "use strict";

    if (window.hynexConsentInitialized) return;
    window.hynexConsentInitialized = true;

    const STORAGE_KEY = "hynex_cookie_preferences_v1";
    const VALID_DAYS = 180;

    const GOOGLE_ID = "G-ZKHETD9CV9";
    const CLARITY_ID = "zv29hf7vym";

    let googleLoaded = false;
    let clarityLoaded = false;

    function getPreferences() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (!saved) return null;

            const age = Date.now() - saved.timestamp;
            const maxAge = VALID_DAYS * 24 * 60 * 60 * 1000;

            if (
                !Number.isFinite(age) ||
                age < 0 ||
                age > maxAge ||
                typeof saved.analytics !== "boolean" ||
                typeof saved.clarity !== "boolean"
            ) {
                return null;
            }

            return saved;

        } catch (error) {

            return null;

        }
    }

    function savePreferences(analytics, clarity) {

        const preferences = {
            analytics: analytics,
            clarity: clarity,
            timestamp: Date.now()
        };

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            );

            return preferences;

        } catch (error) {

            return null;

        }
    }

    function loadGoogleAnalytics() {

        if (googleLoaded) return;

        googleLoaded = true;

        window["ga-disable-" + GOOGLE_ID] = false;

        window.dataLayer = window.dataLayer || [];

        window.gtag = window.gtag || function () {

            window.dataLayer.push(arguments);

        };

        window.gtag("consent", "default", {

            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"

        });

        window.gtag("consent", "update", {

            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"

        });

        window.gtag("js", new Date());

        window.gtag("config", GOOGLE_ID, {

            allow_google_signals: false,
            allow_ad_personalization_signals: false

        });

        const script = document.createElement("script");

        script.async = true;

        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" +
            GOOGLE_ID;

        document.head.appendChild(script);

    }

    function loadMicrosoftClarity() {

        if (clarityLoaded) return;

        clarityLoaded = true;

        window.clarity = window.clarity || function () {

            (window.clarity.q = window.clarity.q || [])
                .push(arguments);

        };

        window.clarity("consentv2", {

            ad_Storage: "denied",
            analytics_Storage: "granted"

        });

        const script = document.createElement("script");

        script.async = true;

        script.src =
            "https://www.clarity.ms/tag/" + CLARITY_ID;

        document.head.appendChild(script);

    }

    function activateTracking(preferences) {

        if (!preferences) return;

        if (preferences.analytics) {

            loadGoogleAnalytics();

        }

        if (preferences.clarity) {

            loadMicrosoftClarity();

        }
    }

    function deleteCookies(pattern) {

        document.cookie.split(";").forEach(function (cookie) {

            const name = cookie.split("=")[0].trim();

            if (!pattern.test(name)) return;

            const expired =
                name +
                "=; Max-Age=0; expires=" +
                "Thu, 01 Jan 1970 00:00:00 GMT; path=/";

            document.cookie = expired;

            document.cookie =
                expired + "; domain=hynexinnovation.com";

            document.cookie =
                expired + "; domain=.hynexinnovation.com";

        });

    }

    function stopGoogleAnalytics() {

        window["ga-disable-" + GOOGLE_ID] = true;

        if (googleLoaded && typeof window.gtag === "function") {

            window.gtag("consent", "update", {

                analytics_storage: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied"

            });

        }

        deleteCookies(/^(_ga($|_)|_gid$|_gat($|_))/);

    }

    function stopMicrosoftClarity() {

        if (
            clarityLoaded &&
            typeof window.clarity === "function"
        ) {

            window.clarity("consentv2", {

                ad_Storage: "denied",
                analytics_Storage: "denied"

            });

        }

        deleteCookies(/^(_clck|_clsk)$/);

    }

    function addStyles() {

        const style = document.createElement("style");

        style.textContent = `

            #hynex-cookie-banner[hidden],
            #hynex-cookie-options[hidden] {
                display: none !important;
            }

            #hynex-cookie-banner {
                position: fixed;
                bottom: 24px;
                left: 24px;
                width: 460px;
                max-width: calc(100vw - 48px);
                max-height: 75vh;
                overflow-y: auto;
                padding: 25px;
                background: #ffffff;
                border: 1px solid #dce8fa;
                border-radius: 18px;
                box-shadow: 0 15px 60px rgba(16,36,71,0.18);
                color: #102447;
                font-family: Arial, sans-serif;
                font-size: 14px;
                line-height: 1.6;
                z-index: 99999;
                box-sizing: border-box;
            }

            #hynex-cookie-banner h2 {
                font-size: 22px;
                line-height: 1.3;
                margin: 0 0 12px;
                color: #102447;
            }

            #hynex-cookie-banner p {
                font-size: 14px;
                margin: 0 0 16px;
                color: #52627a;
            }

            #hynex-cookie-banner a {
                color: #1769f5;
                text-decoration: underline;
            }

            .hynex-cookie-buttons {
                display: flex;
                gap: 10px;
                margin-top: 16px;
            }

            .hynex-cookie-button {
                flex: 1;
                padding: 12px 15px;
                background: #ffffff;
                color: #1769f5;
                border: 1px solid #1769f5;
                border-radius: 8px;
                font-weight: 600;
                font-size: 14px;
                cursor: pointer;
            }

            .hynex-cookie-button:hover {
                background: #edf4ff;
            }

            #hynex-cookie-banner button:focus-visible,
            #hynex-cookie-banner a:focus-visible,
            #hynex-cookie-banner input:focus-visible,
            #hynex-cookie-settings:focus-visible {
                outline: 3px solid #1769f5;
                outline-offset: 3px;
            }

            #hynex-cookie-customize {
                display: block;
                background: none;
                border: none;
                color: #1769f5;
                font-size: 13px;
                cursor: pointer;
                text-decoration: underline;
                margin: 14px auto 0;
            }

            #hynex-cookie-options {
                margin-top: 18px;
                padding: 15px;
                border-radius: 10px;
                background: #f4f8ff;
                border: 1px solid #e1ebf8;
            }

            .hynex-cookie-option {
                display: flex;
                gap: 10px;
                align-items: flex-start;
                padding: 12px 0;
                color: #102447;
                font-size: 13px;
                border-bottom: 1px solid #dce8fa;
            }

            .hynex-cookie-option input {
                width: 17px;
                height: 17px;
                flex-shrink: 0;
                accent-color: #1769f5;
            }

            .hynex-cookie-option small {
                display: block;
                color: #58677c;
            }

            #hynex-cookie-save {
                width: 100%;
                margin-top: 14px;
                background: #1769f5;
                color: #ffffff;
            }

            #hynex-cookie-banner .hynex-cookie-note {
                font-size: 12px;
                text-align: center;
                margin: 14px 0 0;
            }

            #hynex-cookie-message {
                color: #b42318 !important;
                font-size: 13px !important;
                margin-top: 12px !important;
            }

            #hynex-cookie-settings {
                display: inline-block;
                margin: 12px auto;
                padding: 6px 12px;
                border: 1px solid currentColor;
                border-radius: 6px;
                background: transparent;
                color: inherit;
                font-size: 13px;
                cursor: pointer;
            }

            @media (max-width: 600px) {

                #hynex-cookie-banner {
                    bottom: 15px;
                    left: 15px;
                    width: calc(100% - 30px);
                    max-width: calc(100% - 30px);
                    padding: 20px;
                    border-radius: 14px;
                }

                #hynex-cookie-banner h2 {
                    font-size: 19px;
                }

                .hynex-cookie-button {
                    font-size: 13px;
                    padding: 12px 8px;
                }
            }

        `;

        document.head.appendChild(style);

    }

    function initializeConsent() {

        addStyles();

        const banner = document.createElement("section");

        banner.id = "hynex-cookie-banner";

        banner.setAttribute("role", "region");

        banner.setAttribute(
            "aria-labelledby",
            "hynex-cookie-title"
        );

        banner.hidden = true;

        banner.innerHTML = `

            <h2 id="hynex-cookie-title">
                Your Privacy Matters
            </h2>

            <p>
                We use optional analytics and session
                recording technologies to understand
                website usage and improve your experience.
                You can accept, reject or customize
                your preferences.
            </p>

            <div class="hynex-cookie-buttons">

                <button type="button"
                        class="hynex-cookie-button"
                        id="hynex-cookie-accept">
                    Accept All
                </button>

                <button type="button"
                        class="hynex-cookie-button"
                        id="hynex-cookie-reject">
                    Reject All
                </button>

            </div>

            <button type="button"
                    id="hynex-cookie-customize"
                    aria-controls="hynex-cookie-options"
                    aria-expanded="false">
                Customize Preferences
            </button>

            <div id="hynex-cookie-options" hidden>

                <div class="hynex-cookie-option">
                    <div>
                        <strong>Essential Storage</strong>
                        <small>
                            Always active. Remembers
                            your privacy preferences.
                        </small>
                    </div>
                </div>

                <label class="hynex-cookie-option">

                    <input type="checkbox"
                           id="hynex-analytics-choice">

                    <span>
                        <strong>Google Analytics</strong>
                        <small>
                            Measures website traffic,
                            page visits and interactions.
                        </small>
                    </span>

                </label>

                <label class="hynex-cookie-option">

                    <input type="checkbox"
                           id="hynex-clarity-choice">

                    <span>
                        <strong>Microsoft Clarity</strong>
                        <small>
                            Helps us understand visitor
                            behavior through session
                            recordings and heatmaps.
                        </small>
                    </span>

                </label>

                <button type="button"
                        class="hynex-cookie-button"
                        id="hynex-cookie-save">
                    Save Preferences
                </button>

            </div>

            <p class="hynex-cookie-note">
                Change your preferences at any time
                using Cookie Settings in the footer.
                Changing preferences may reload this page.
            </p>

            <p class="hynex-cookie-note">
                <a href="/privacy-policy.html">
                    Privacy Policy
                </a>
            </p>

            <p id="hynex-cookie-message"
               role="status"
               aria-live="polite"></p>

        `;

        document.body.appendChild(banner);

        const options = document.getElementById(
            "hynex-cookie-options"
        );

        const customize = document.getElementById(
            "hynex-cookie-customize"
        );

        const analyticsChoice = document.getElementById(
            "hynex-analytics-choice"
        );

        const clarityChoice = document.getElementById(
            "hynex-clarity-choice"
        );

        const message = document.getElementById(
            "hynex-cookie-message"
        );

        const settingsButton = document.createElement("button");

        settingsButton.type = "button";
        settingsButton.id = "hynex-cookie-settings";
        settingsButton.textContent = "Cookie Settings";

        const footer = document.querySelector("footer");

        if (footer) {

            footer.appendChild(settingsButton);

        } else {

            document.body.appendChild(settingsButton);

        }

        function showBanner(customizeOpen) {

            const preferences = getPreferences();

            analyticsChoice.checked =
                Boolean(preferences && preferences.analytics);

            clarityChoice.checked =
                Boolean(preferences && preferences.clarity);

            options.hidden = !customizeOpen;

            customize.setAttribute(
                "aria-expanded",
                String(customizeOpen)
            );

            message.textContent = "";

            banner.hidden = false;

        }

        function applyChoice(analytics, clarity) {

            const previous = getPreferences();

            const preferences = savePreferences(
                analytics,
                clarity
            );

            if (!preferences) {

                if (googleLoaded) stopGoogleAnalytics();
                if (clarityLoaded) stopMicrosoftClarity();

                message.textContent =
                    "Your preferences could not be saved. " +
                    "Please check your browser storage settings. " +
                    "Optional tracking will remain disabled " +
                    "after reloading this page.";

                if (googleLoaded || clarityLoaded) {

                    window.location.reload();

                }

                return;

            }

            if (!analytics) stopGoogleAnalytics();
            if (!clarity) stopMicrosoftClarity();

            banner.hidden = true;

            const changed = previous && (

                previous.analytics !== analytics ||
                previous.clarity !== clarity

            );

            if (changed && (googleLoaded || clarityLoaded)) {

                window.location.reload();

                return;

            }

            activateTracking(preferences);

            settingsButton.focus({ preventScroll: true });

        }

        document.getElementById("hynex-cookie-accept")
            .addEventListener("click", function () {

                applyChoice(true, true);

            });

        document.getElementById("hynex-cookie-reject")
            .addEventListener("click", function () {

                applyChoice(false, false);

            });

        customize.addEventListener("click", function () {

            options.hidden = !options.hidden;

            customize.setAttribute(
                "aria-expanded",
                String(!options.hidden)
            );

        });

        document.getElementById("hynex-cookie-save")
            .addEventListener("click", function () {

                applyChoice(
                    analyticsChoice.checked,
                    clarityChoice.checked
                );

            });

        settingsButton.addEventListener("click", function () {

            showBanner(true);

            customize.focus();

        });

        window.addEventListener("storage", function (event) {

            if (event.key === STORAGE_KEY) {

                const latest = getPreferences();

                if (!latest || !latest.analytics) {

                    stopGoogleAnalytics();

                }

                if (!latest || !latest.clarity) {

                    stopMicrosoftClarity();

                }

                window.location.reload();

            }

        });

        const saved = getPreferences();

        if (saved) {

            if (!saved.analytics) stopGoogleAnalytics();
            if (!saved.clarity) stopMicrosoftClarity();

            activateTracking(saved);

        } else {

            stopGoogleAnalytics();
            stopMicrosoftClarity();

            showBanner(false);

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeConsent
        );

    } else {

        initializeConsent();

    }

})();

/**
 * Centralized API utility for Bold Edit static frontend.
 * Uses APP_CONFIG.API_BASE_URL from config.js.
 */
const BoldEditAPI = {
    async request(endpoint, options = {}) {
        const baseUrl = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.API_BASE_URL)
            ? APP_CONFIG.API_BASE_URL.replace(/\/+$/, "")
            : "";
        const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
        const url = `${baseUrl}${path}`;

        const defaultHeaders = {
            "Content-Type": "application/json"
        };

        const response = await fetch(url, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...(options.headers || {})
            }
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => response.statusText);
            throw new Error(`API Error (${response.status}): ${errorText}`);
        }

        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
            return response.json();
        }
        return response.text();
    },

    get(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: "GET" });
    },

    post(endpoint, body, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "POST",
            body: JSON.stringify(body)
        });
    },

    put(endpoint, body, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "PUT",
            body: JSON.stringify(body)
        });
    },

    delete(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: "DELETE" });
    }
};

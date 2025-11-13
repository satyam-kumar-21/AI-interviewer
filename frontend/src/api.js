import axios from "axios";

const BASE_URL = "http://localhost:5000/api/interview"; // Change if deployed

export const startInterviewAPI = async(data) => {
    try {
        const response = await axios.post(BASE_URL + "/start", data);
        return response.data;
    } catch (error) {
        console.error("Start Interview API Error:", error);

        let errMsg = "Unknown error occurred";

        if (error.response && error.response.data) {
            const data = error.response.data;

            if (typeof data === "string") {
                errMsg = data;
            } else if (data.message) {
                errMsg = data.message;
            } else {
                try {
                    errMsg = JSON.stringify(data);
                } catch (e) {
                    errMsg = "Error parsing server response";
                }
            }
        } else {
            if (error.message) {
                errMsg = error.message;
            }
        }

        return { success: false, error: errMsg };
    }
};

export const analyzeAnswerAPI = async(data) => {
    try {
        const response = await axios.post(BASE_URL + "/analyze", data);
        return response.data;
    } catch (error) {
        console.error("Analyze Answer API Error:", error);

        let errMsg = "Unknown error occurred";

        if (error.response && error.response.data) {
            const data = error.response.data;

            if (typeof data === "string") {
                errMsg = data;
            } else if (data.message) {
                errMsg = data.message;
            } else {
                try {
                    errMsg = JSON.stringify(data);
                } catch (e) {
                    errMsg = "Error parsing server response";
                }
            }
        } else {
            if (error.message) {
                errMsg = error.message;
            }
        }

        return { success: false, error: errMsg };
    }
};
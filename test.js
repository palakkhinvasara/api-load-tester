import http from "k6/http";

export const options = {
    scenarios: {
        load_test: {
            executor: "constant-arrival-rate",

            rate: 5000,

            timeUnit: "1s",

            duration: "1m",

            preAllocatedVUs: 70,

            maxVUs:500
        }
    }
};

export default function () {
    http.get("http://localhost:3000/users/123");
}
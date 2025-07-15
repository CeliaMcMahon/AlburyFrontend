const ENV: "development" | "production" = "development";

const DEV_URL = "http://localhost:5006";
const PROD_URL = "";

export const API_URL = ENV === "development" ? DEV_URL : PROD_URL;

export const ADMIN_GROUP_ID = "9aaebb99-76ba-4277-8a30-17335aaa37ba";

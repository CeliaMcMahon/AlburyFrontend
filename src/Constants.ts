const ENV: "development" | "production" = "development";

const DEV_URL = "http://localhost:5006";
const PROD_URL = "";

export const API_URL = ENV === "development" ? DEV_URL : PROD_URL;

export const ADMIN_GROUP_ID = "9aaebb99-76ba-4277-8a30-17335aaa37ba";
export const ALL_STAFF_GROUP_ID = "7848354b-b7e9-4c12-befb-f2142c27c7bf";

const ENV = "development";

const DEV_URL = "localhost:5006";
const PROD_URL = "";

export const API_URL = ENV === "development" ? DEV_URL : PROD_URL;

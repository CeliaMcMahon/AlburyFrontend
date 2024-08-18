module.exports = {
    roots: ["<rootDir>/src"],
    
    transform: {
      "^.+\\.tsx?$": "ts-jest",
    },
  
    testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.tsx?$",
  
    moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  
    clearMocks: true,
  
    collectCoverage: true,
    collectCoverageFrom: [
      "src/**/*.{ts,tsx}",
      "!src/index.tsx",
      "!src/**/*.d.ts",
    ],
    coverageDirectory: "coverage",
    coverageReporters: ["json", "lcov", "text", "clover"],
  
    moduleNameMapper: {
      "\\.(css|less|scss|sass)$": "identity-obj-proxy",
      "\\.(gif|ttf|eot|svg|jpg|jpeg|png|woff|woff2)$": "jest-transform-stub",
    },
  
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
  
    testEnvironment: "jsdom",
  
    moduleDirectories: ["node_modules", "src"],
  };
  
# AlburyCity Council Innovation Portal

## Project Overview

This project is an **Innovation Portal** developed for **AlburyCity Council** by students of Charles Sturt University (Celia McMahon, Nadia Couch, Daniel Thornton, Mitchell Dederer, and Sebastian Steele). The portal allows users to **submit new ideas**, **interact with others' ideas**, and **vote** or **comment** on them. The platform encourages collaborative engagement and aims to drive innovation within the community by collecting, discussing, and enhancing ideas.

### Key Features

- **Submit Ideas**: Users can submit innovative ideas related to the AlburyCity Council's goals, such as environmental sustainability, community improvements, or infrastructure.
- **Vote on Ideas**: Users can upvote or downvote ideas to show their support or disapproval.
- **Comment and Discuss**: Each idea allows for discussion through comments, encouraging collaboration and feedback.
- **Admin Controls**: Administrators have additional control over content, including moderating submissions and setting idea progress.

## Tech Stack

- **React**: A JavaScript library for building user interfaces, used to develop the front-end of the application.
- **TypeScript**: Provides static typing to improve code quality and development experience.
- **Vite**: A fast build tool and development server that optimizes development performance for React projects.
- **React Query**: Manages data fetching, caching, synchronization, and updates in the app.
- **MSAL (Microsoft Authentication Library)**: Used for user authentication, integrated with Azure Active Directory.
- **Tailwind CSS**: A utility-first CSS framework for designing responsive and modern UI components.
- **React Router**: Handles the client-side routing to navigate between pages.
- **.NET (Azure Static Web Apps)**: The backend is powered by .NET and hosted on Azure Static Web Apps, offering scalable and secure infrastructure for static content and serverless APIs.
- **Azure Cosmos DB**: A globally distributed, multi-model database service used for handling data storage, providing high availability and low-latency access to data.

## How to Run the Project

### Prerequisites

- **Node.js**: Ensure you have Node.js installed on your system (version 14.x or above is recommended).
- **Package Manager**: You'll need either `npm` or `yarn` to install project dependencies.

### Steps to Run Locally

1. **Clone the Repository**:

   ```bash
   git clone https://github.com/your-username/alburycity-innovation-portal.git
   cd alburycity-innovation-portal
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Run the Development Server**:

   ```bash
   npm run dev
   ```

4. **Azure Backend**:
   The backend is a .NET API hosted on Azure Static Web Apps, connected to a Cosmos DB for data storage. Ensure the correct Azure environment and credentials are set up to interface with these services.

5. **Start Static Web Apps**:

   ```bash
   swa start http://localhost:5173/ --api-location ./api --run
   ```

6. **Access the Application**:

   Once the server is running, click the link to **http://localhost:4280** to open your browser and view the application.

## Key Dependencies

- **React**: Core front-end framework for building the UI.
- **TypeScript**: Provides static typing and interfaces.
- **Vite**: A fast, modern build tool and dev server for optimized development.
- **MSAL (Microsoft Authentication Library)**: Integrates Azure Active Directory for secure authentication.
- **React Query**: For efficient data fetching, caching, and state synchronization.
- **Tailwind CSS**: A modern CSS framework for rapid UI development.
- **React Router**: For client-side routing and navigation.
- **React Toastify**: Displays toast notifications for success, error, and other events.

## React + TypeScript + Vite

This project uses **React**, **TypeScript**, and **Vite** for fast development and optimized builds.

## Expanding the ESLint Configuration

If you're developing a production application, we recommend updating the ESLint configuration to enable type-aware lint rules:

### Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json', './tsconfig.app.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list

## Running ESLint

Run ESLint to check for code quality issues:

```bash
npm run lint
```
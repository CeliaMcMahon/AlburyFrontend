# Developer Documentation

## Back End Configuration

### Database

#### Azure Cosmos DB account

Name: albury-db

Link: [albury-db - Microsoft Azure](https://portal.azure.com/#@mitchelldederergmail.onmicrosoft.com/resource/subscriptions/9c788393-d9d4-4972-95f2-7a7b0c602f39/resourceGroups/rg-albury/providers/Microsoft.DocumentDB/databaseAccounts/albury-db/overview) \[TO BE UPDATED ONCE WE TRANSFER TO THEIR AZURE INSTANCE\]

### Instruction Guide: Navigating and Editing Documents in Azure Cosmos DB

#### Navigate to the Container

1. **Open Data Explorer:**
   - In the Azure portal, navigate to your Cosmos DB account.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/7cca31c1-b519-4895-a2c5-fb657e0717fb/image.png)
   - Click on **Data Explorer** in the left-hand menu.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/a04f8510-94cd-40d4-8e19-a304a6831299/image.png)
2. **Expand Database:**
   - In Data Explorer, find the database that contains the container you want to access.
   - Click on the database name to expand it.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/6f67cf8b-0428-43e5-908d-99d481c839b1/image.png)
3. **Expand Container:**
   - Under the expanded database, locate the container that holds the data you want to update.
   - Click on the container name to expand it.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/340f3200-2104-459e-bd65-501f5ca8bd28/image.png)

#### View Documents

1. **Click on Items:**
   Under the expanded container, click on the **Items** option.
   - This will display a list of documents (items) stored in the container.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/ed1326c1-03a6-4452-82f3-4459642ceff9/image.png)

#### Edit a Document

1. **Select a Document:**
   - From the list of documents, click on the document you want to update.
   - The document will open in an editor within the portal.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/ff28e823-028a-4430-8577-79e15e9aa3b3/image.png)
2. **Make Changes:**
   - In the editor, make the necessary changes to the document’s JSON content.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/acce02f0-d028-48b1-a4d4-b67a787b6e02/image.png)
3. **Save Changes:**
   - After making the changes, click on the **Update** button to update the document in the container.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/a73f4979-aebd-4374-be8d-65f68a2b2da6/image.png)

#### Add a New Document

1. **Click on New Document:**
   - In the Items view, click on the **New Document** button.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/e36dd268-7029-4ceb-9116-d602ee4dc05c/image.png)
2. **Enter JSON Content:**
   - A new editor window will open with some placeholder information.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/aacee452-31fa-4452-aed0-923e0547ddd2/image.png)
   - Enter the JSON content for the new document. This will be the same format as any of the other items (not including any information prefixed by an underscore (e.g. "\_rid:")
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/34290b5e-f283-4fbc-98b3-fb4cd80c4695/image.png)
3. **Save the New Document:**
   - Once you have entered the content, click on the **Save** button to add the new document to the container.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/2e9b467c-4295-463a-ba4c-f5b3a1ad8a4e/image.png)
   - You will then see the new item in the list of items, with the new item's system information automatically added.
     ![](https://t9016198047.p.clickup-attachments.com/t9016198047/0f4e6fb3-e65c-47bd-9188-894c98ca935d/image.png)

#### Important Information:

- **Do Not Delete Existing Items:**
  - Deleting existing items can impact the UI and other functionalities. Instead of deleting, set the property `isVisible` to `false` for items you no longer want to be visible.
- **Add New Items:**
  - When adding new items, ensure the property `isVisible` is set to `true` so they are available as options.

By following these steps and guidelines, you can effectively manage your documents in Azure Cosmos DB without disrupting the UI or other functionalities.

####

## Back End Diagrams

## Front End Configuiration

### Components

#### Loader

The loader component is used to wrap other components and display a visual indication that they are loading, it can be used with the default Icon (a spinning circle) or can have a custom spinner send to it.

**Props**

| Prop               | Type        | Description                                                      |
| ------------------ | ----------- | ---------------------------------------------------------------- | ---- | ---- | ------ | ---------------------------- |
| `isLoading`        | `boolean`   | Determines whether the loader is displayed.                      |
| `size`             | `"sm"       | "md"                                                             | "lg" | "xl" | "2xl"` | Sets the size of the loader. |
| `children`         | `ReactNode` | The content to display when not loading.                         |
| `alternateSpinner` | `ReactNode` | Custom spinner element to render instead of the default spinner. |

**Basic Usage**

To use the `Loader` component, import it and include it in your JSX. The `Loader` component takes three main props:

- **isLoading**: A boolean indicating whether the loader should be shown.
- **size**: The size of the loader, which can be one of `"sm"`, `"md"`, `"lg"`, `"xl"`, or `"2xl"`.
- **children**: The content to display when not loading.

```typescript
<Loader isLoading={true} size="md">
  <div>Loaded content</div>
</Loader>
```

#### Typography Components

The Typography components exist to allows the text and titles in the application to match the required design parameters. They should be used for the majority of text, titles and subtitles in the application.

**Props**

| Component | Prop     | Type      | Description                                 |
| --------- | -------- | --------- | ------------------------------------------- |
| SubTitle  | children | ReactNode | The content to be wrapped as a subtitle.    |
| Text      | children | ReactNode | The content to be wrapped as standard text. |
| Title     | children | ReactNode | The content to be wrapped as a title.       |

**Basic Usage**

To use these components, import them and include them in your JSX. Each component wraps its children with the specified CSS styles as per Albury guidelines.

**SubTitle Component**

```javascript
import SubTitle from './SubTitle';<div><SubTitle>
  This is a subtitle
</SubTitle><Title>
  This is a title
</Title><Text>
This Is Text
<Text/></div>
```

#### Idea card

The idea card is used to represent ideas in the idea list.

**Props**

| Prop         | Type       | Description                                                   |
| ------------ | ---------- | ------------------------------------------------------------- |
| title        | string     | Title of the idea.                                            |
| body         | string     | Body text of the idea.                                        |
| upvotes      | number     | Number of upvotes.                                            |
| downVotes    | number     | Number of downvotes.                                          |
| onClick      | () => void | OnClick handler for the row.                                  |
| commentCount | number     | Number of comments.                                           |
| ideaScore    | number?    | (Optional) Idea score; when present shows the icon and value. |
| asignee      | string?    | (Optional) When present, shows the assignee.                  |

**Basic Usage**

To use the IdeaCard component, import it and include it in your JSX. The IdeaCard component takes several props to display an idea item in a list.

```javascript
import {
  BarChart,
  ChevronRight,
  Lightbulb,
  LucideMessageCircle,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import Title from "../Typography/Title";
import Text from "../Typography/Text";

<IdeaCard
  title="Innovative Idea"
  body="This is a detailed description of the innovative idea."
  upvotes={100}
  downVotes={10}
  commentCount={20}
  onClick={() => console.log("Idea clicked")}
  ideaScore={85}
  asignee="John Doe"
/>;
```

#### Idea Skeleton

`IdeaCardSkeleton` is a placeholder component that displays a loading state for an idea item within a list. It is non-interactive and serves as a visual placeholder while actual data is being loaded.

**Props**

This component does not take any props.

**Basic Usage**

To use the `IdeaCardSkeleton` component, simply import it and include it in your JSX. The component does not take any props.

```plain
<IdeaCardSkeleton />
```

**Example**

Below is an example of how to use the `IdeaCardSkeleton` component in your project:

```javascript
import { IdeaCardSkeleton } from "./path/to/IdeaCardSkeleton";

function YourComponent() {
  return (
    <div>
      <IdeaCardSkeleton />
      <IdeaCardSkeleton />
      <IdeaCardSkeleton />
    </div>
  );
}
```

###

### Functions

#### Toast Utilities

These utility functions leverage the `react-toastify` library to display different types of toast notifications. They provide an easy way to show success, error, warning, and info messages with Tailwind CSS styling.

#### Import

To use these functions, you need to import them from the module where they are defined, along with `react-toastify`.

```plain

import { toast, ToastOptions } from "react-toastify";


```

#### Functions

##### `showSuccessToast`

Displays a success toast notification.

```typescript
/**
 * Show a success toast notification.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */ export function showSuccessToast(
  message: string,
  options?: ToastOptions
): void {
  toast.success(message, {
    ...options,
    className: "bg-green-100 text-green-900",
  });
}
```

#####

##### `showErrorToast`

Displays an error toast notification.

```typescript
/**
 * Show an error toast notification.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */ export function showErrorToast(
  message: string,
  options?: ToastOptions
): void {
  toast.error(message, {
    ...options,
    className: "bg-red-100 text-red-900",
  });
}
```

#####

##### `showWarningToast`

Displays a warning toast notification.

```javascript
/**
 * Show a warning toast notification with Tailwind CSS styling.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */ export function showWarningToast(
  message: string,
  options?: ToastOptions
): void {
  toast.warn(message, {
    ...options,
    className: "bg-yellow-100 text-yellow-900",
  });
}
```

#####

##### `showInfoToast`

Displays an info toast notification.

```javascript
/**
 * Show an info toast notification with Tailwind CSS styling.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */ export function showInfoToast(
  message: string,
  options?: ToastOptions
): void {
  toast.info(message, {
    ...options,
    className: "bg-blue-100 text-blue-900",
  });
}
```

####

**Basic Usage**

To use these functions, first make sure to import them into your component or module.

```typescript
import {
  showSuccessToast,
  showErrorToast,
  showWarningToast,
  showInfoToast,
} from "./path-to-toast-functions";

// Example usage:showSuccessToast("Operation completed successfully!");
showErrorToast("An error occurred while processing your request.");
showWarningToast("Please be cautious with this action.");
showInfoToast("Here is some information you might find useful.");
```

Each function accepts a `message` parameter to display in the toast and an optional `options` parameter for additional customization. The `options` parameter can include any of the configuration options available in `react-toastify`, such as `position`, `autoClose`, `hideProgressBar`, etc.

### Layout & Design Structure

## Front End Diagrams

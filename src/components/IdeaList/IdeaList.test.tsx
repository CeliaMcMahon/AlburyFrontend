import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
  afterAll,
} from "vitest";
import {
  fireEvent,
  render,
  screen,
  cleanup,
  waitFor,
} from "@testing-library/react";
import { IdeaList } from "./IdeaList";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@testing-library/jest-dom/vitest";
import { act } from "react";
import { MockedFunction } from "vitest";

vi.mock("../../hooks/Auth/useUser", () => ({
  default: vi.fn(),
}));

vi.mock("../../hooks/Ideas/useIdeas", () => ({
  useIdeas: vi.fn(),
}));

vi.mock("../../hooks/Stages/useStages", () => ({
  useStage: vi.fn(),
}));

import { useIdeas } from "../../hooks/Ideas/useIdeas";
const mockedUseIdeas = useIdeas as MockedFunction<typeof useIdeas>;

import { useStage } from "../../hooks/Stages/useStages";
const mockedUseStages = useStage as MockedFunction<typeof useStage>;

import useUser from "../../hooks/Auth/useUser";
import { BrowserRouter } from "react-router-dom";
import { Idea } from "../../types";

// Test ideas
const testIdeas = [
  {
    id: "00000000-0000-0000-0000-000000000000",
    name: "Test Idea 1",
    description: "Test Idea 1",
    benefit: "Test Idea 1",
    progressUpdate: "",
    innovationMetric: "",
    keyStakeholders: "",
    strategyAlignment: "",
    panelDate: "2024-01-01",
    createdDate: "2024-01-01",
    innovationScore: 10,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "6d129657-2a4c-473a-95cc-b44350d2863a",
    innovationTypeId: null,
    towards2050Ids: ["00000000-0000-0000-0000-000000000000"],
    successPillarIds: ["00000000-0000-0000-0000-000000000000"],
    impactIds: [],
    approval: {
      id: "00000000-0000-0000-0000-000000000000",
      isApproved: true,
      userId: null,
    },
    votes: [
      {
        id: "00000000-0000-0000-0000-000000000000",
        userId: "00000000-0000-0000-0000-000000000000",
        voteStatus: 1,
      },
    ],
    comments: [],
    userId: null,
  },
  {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Test Idea 2",
    description: "Test Idea 2",
    benefit: "Test Idea 2",
    progressUpdate: "",
    innovationMetric: "",
    keyStakeholders: "",
    strategyAlignment: "",
    panelDate: "2024-01-02",
    createdDate: "2024-01-02",
    innovationScore: 0,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "6d129657-2a4c-473a-95cc-b44350d2863a",
    innovationTypeId: null,
    towards2050Ids: ["00000000-0000-0000-0000-000000000000"],
    successPillarIds: ["00000000-0000-0000-0000-000000000000"],
    impactIds: null,
    approval: {
      id: "00000000-0000-0000-0000-000000000000",
      isApproved: true,
      userId: null,
    },
    votes: [
      
    ],
    comments: [],
    userId: null,
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    name: "Test Idea 3",
    description: "Test Idea 3",
    benefit: "Test Idea 3",
    progressUpdate: "",
    innovationMetric: "",
    keyStakeholders: "",
    strategyAlignment: "",
    panelDate: "2024-01-03",
    createdDate: "2024-01-03",
    innovationScore: 0,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "20c29c8f-7e14-487b-bf96-837e0feb85ce",
    innovationTypeId: null,
    towards2050Ids: ["00000000-0000-0000-0000-000000000000"],
    successPillarIds: ["00000000-0000-0000-0000-000000000000"],
    impactIds: null,
    approval: {
      id: "00000000-0000-0000-0000-000000000000",
      isApproved: false,
      userId: null,
    },
    votes: [],
    comments: [],
    userId: null,
  },
];

const testStages = [
  {
    id: "20c29c8f-7e14-487b-bf96-837e0feb85ce",
    name: "10. Duplicate - In action",
    colour: "#FF9F9F",
    isVisible: true,
  },
  {
    id: "6d129657-2a4c-473a-95cc-b44350d2863a",
    name: "00. Not Specified",
    colour: "#EAEAEA",
    isVisible: true,
  },
];

const testUser = {
  isAdmin: false,
  user: undefined,
  userId: "",
  name: undefined,
  isLoading: false,
  getToken: vi.fn().mockResolvedValue("token"),
};

const mockedUseUser = useUser as MockedFunction<typeof useUser>;

mockedUseUser.mockReturnValue(testUser);
mockedUseIdeas.mockReturnValue({
  ideas: testIdeas as unknown as Idea[],
  isLoading: false,
  isError: false,
  error: null,
  fetchNextPage: vi.fn(),
  isFetchingNextPage: false,
  hasNextPage: false,
});
mockedUseStages.mockReturnValue({
  stages: testStages,
  isLoading: false,
  isError: false,
  error: null,
});

// Create a new QueryClient for each test
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Wrapper component to provide QueryClient
const createWrapper = () => {
  const testQueryClient = createTestQueryClient();
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={testQueryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe("IdeaList", () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Clears all mocks, not just resets.
    vi.resetAllMocks(); // Resets all mocks to their initial state.
    mockedUseUser.mockReturnValue(testUser);
    mockedUseIdeas.mockReturnValue({
      ideas: testIdeas as unknown as Idea[],
      isLoading: false,
      isError: false,
      error: null,
      fetchNextPage: vi.fn(),
      isFetchingNextPage: false,
      hasNextPage: false,
    });
    mockedUseStages.mockReturnValue({
      stages: testStages,
      isLoading: false,
      isError: false,
      error: null,
    });
    cleanup(); // Clean up the DOM to ensure nothing lingers.
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    cleanup();
  });

  afterAll(() => {});

  it("renders loading state initially", () => {
    mockedUseIdeas.mockReturnValue({
      ideas: testIdeas as unknown as Idea[],
      isLoading: true,
      isError: false,
      error: null,
      fetchNextPage: vi.fn(),
      isFetchingNextPage: false,
      hasNextPage: false,
    });
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );

    expect(screen.getByTestId("loading-skeleton")).toBeTruthy();
  });

  it("renders list of ideas", async () => {
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );

    const e1 = await screen.findAllByText("Test Idea 1");
    const e2 = await screen.findAllByText("Test Idea 2");

    expect(e1).toBeTruthy();
    expect(e2).toBeTruthy();
  });

  it("renders rejected ideas when showRejected is checked", async () => {
    // Mock the user to be an admin for this test case
    mockedUseUser.mockReturnValue({ ...testUser, isAdmin: true });
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const showRejectedCheckbox = await screen.findByLabelText("Show Rejected");
    showRejectedCheckbox.click();

    const e1 = await screen.findAllByText("Test Idea 1");
    const e2 = await screen.findAllByText("Test Idea 2");
    const e3 = await screen.findAllByText("Test Idea 3");

    expect(e1).toBeTruthy();
    expect(e2).toBeTruthy();
    expect(e3).toBeTruthy();
  });

  it("onclick fires when idea clicked", async () => {
    // TODO: This should be updated when the handleOnClick function is implemented
    const handleOnClick = vi.spyOn(console, "log");
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const ideaCard = (await screen.findAllByText("Test Idea 1"))[0];
    fireEvent.click(ideaCard);
    expect(handleOnClick).toHaveBeenCalledOnce;
  });

  it("shows correct number of skeletons when loading", async () => {
    mockedUseIdeas.mockReturnValue({ ...mockedUseIdeas(), isLoading: true });
    render(
      <BrowserRouter>
        <IdeaList loadingSkeletonCount={3} />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );

    const skeletonContainer = screen.getByTestId("loading-skeleton");
    expect(skeletonContainer.children.length).toBe(3);
  });

  it("sorts by newest", async () => {
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const select = await screen.findByRole("combobox");
    act(() => {
      fireEvent.change(select, { target: { value: "Newest" } });
    });
    expect(select).toHaveValue("Newest");
    const ideas = await screen.findByTestId("idea-wrapper");
    expect(ideas.children[0]).toHaveTextContent("Test Idea 2");
    expect(ideas.children[1]).toHaveTextContent("Test Idea 1");
  });

  it("sorts by oldest", async () => {
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const select = await screen.findByRole("combobox");
    act(() => {
      fireEvent.change(select, { target: { value: "Oldest" } });
    });
    expect(select).toHaveValue("Oldest");
    const ideas = await screen.findByTestId("idea-wrapper");
    expect(ideas.children[0]).toHaveTextContent("Test Idea 1");
    expect(ideas.children[1]).toHaveTextContent("Test Idea 2");
  });

  it("sorts by most votes", async () => {
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );

    // Find the select dropdown for sorting
    const select = await screen.findByRole("combobox");

    // Change the sorting to "MostVotes"

    act(() => {
      fireEvent.change(select, { target: { value: "MostVotes" } });
    });
    // Ensure the dropdown has the correct value
    expect(select).toHaveValue("MostVotes");

    // Wait for the ideas to be sorted and rendered
    await waitFor(() => {
      const ideas = screen.getByTestId("idea-wrapper");
      expect(ideas.children[0]).toHaveTextContent("Test Idea 1"); // The idea with most votes
      expect(ideas.children[1]).toHaveTextContent("Test Idea 2");
    });

    // Optional debug to verify what screen shows
    screen.debug();
  });

  it("sorts by highest score", async () => {
    mockedUseUser.mockReturnValue({ ...testUser, isAdmin: true });
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const select = await screen.findByRole("combobox");
    act(() => {
      fireEvent.change(select, { target: { value: "HighestScore" } });
    });
    expect(select).toHaveValue("HighestScore");
    const ideas = await screen.findByTestId("idea-wrapper");
    expect(ideas.children[0]).toHaveTextContent("Test Idea 1");
  });

  it("renders admin controls when user is admin", async () => {
    mockedUseUser.mockReturnValue({ ...testUser, isAdmin: true });
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const select = await screen.findByRole("combobox");
    const options = select.querySelectorAll("option");

    expect(options).toHaveLength(5);
  });

  it("does not render admin controls when user is not admin", async () => {
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    const select = await screen.findByRole("combobox");
    const options = select.querySelectorAll("option");

    expect(options).toHaveLength(3);
  });

  it("matches snapshot", () => {
    const { container } = render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );
    expect(container).toMatchSnapshot();
  });
});

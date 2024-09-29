import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
  afterAll,
} from "vitest";
import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { IdeaList } from "./IdeaList";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import "@testing-library/jest-dom/vitest";
import { act } from "react";
import { MockedFunction } from "vitest";

vi.mock("../../hooks/Auth/useUser", () => ({
  default: vi.fn(),
}));

import useUser from "../../hooks/Auth/useUser";
import { BrowserRouter } from "react-router-dom";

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
    panelDate: null,
    createdDate: "2024-01-01",
    innovationScore: 10,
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
    panelDate: null,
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
    id: "00000000-0000-0000-0000-000000000002",
    name: "Test Idea 3",
    description: "Test Idea 3",
    benefit: "Test Idea 3",
    progressUpdate: "",
    innovationMetric: "",
    keyStakeholders: "",
    strategyAlignment: "",
    panelDate: null,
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
    name: "Not Progressing",
    colour: "#FF9F9F",
  },
  {
    id: "6d129657-2a4c-473a-95cc-b44350d2863a",
    name: "Unassigned",
    colour: "#EAEAEA",
  },
];

const testUser = {
  isAdmin: false,
  user: {
    homeAccountId: "",
    environment: "",
    tenantId: "",
    username: "",
    localAccountId: "",
    name: undefined,
    idToken: undefined,
    idTokenClaims: undefined,
    nativeAccountId: undefined,
    authorityType: undefined,
    tenantProfiles: undefined,
  },
  userId: "",
  name: undefined,
  bearerToken: "token",
  isLoading: false,
};

const mockedUseUser = useUser as MockedFunction<typeof useUser>;

// Create a new QueryClient for each test
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Setup a mock server with MSW
const server = setupServer(
  http.get(`/api/ideas`, () => {
    return HttpResponse.json(testIdeas);
  }),
  http.get(`/api/stages`, () => {
    return HttpResponse.json(testStages);
  })
);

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
    server.listen();
    vi.resetAllMocks();

    mockedUseUser.mockReturnValue(testUser);
  });

  afterEach(() => {
    server.resetHandlers();
    vi.clearAllTimers();
    vi.useRealTimers();
    cleanup();
  });

  afterAll(() => {
    server.close();
  });

  it("renders error message when API request fails", async () => {
    vi.useRealTimers();
    server.use(
      http.get(`api/ideas`, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );
    render(
      <BrowserRouter>
        <IdeaList />
      </BrowserRouter>,
      { wrapper: createWrapper() }
    );

    // TODO: Should be updated depending on the error handling implementation
    expect(await screen.findByText("Error loading ideas")).toBeTruthy();
  });

  it("renders loading state initially", async () => {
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
    vi.useFakeTimers();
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
    const select = await screen.findByRole("combobox");
    act(() => {
      fireEvent.change(select, { target: { value: "MostVotes" } });
    });
    expect(select).toHaveValue("MostVotes");
    const ideas = await screen.findByTestId("idea-wrapper");
    expect(ideas.children[0]).toHaveTextContent("Test Idea 1");
    expect(ideas.children[1]).toHaveTextContent("Test Idea 2");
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
    expect(ideas.children[1]).toHaveTextContent("Test Idea 2");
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

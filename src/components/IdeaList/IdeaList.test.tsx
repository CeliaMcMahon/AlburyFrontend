import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
  afterAll,
} from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { IdeaList } from "./IdeaList";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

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
    innovationScore: 0,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "00000000-0000-0000-0000-000000000000",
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
    createdDate: "2024-01-01",
    innovationScore: 0,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "00000000-0000-0000-0000-000000000000",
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
    createdDate: "2024-01-01",
    innovationScore: 0,
    assignedClusterId: null,
    ideatorClusterId: "00000000-0000-0000-0000-000000000000",
    stageId: "00000000-0000-0000-0000-000000000000",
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
  http.get(`api/ideas`, () => {
    return HttpResponse.json(testIdeas);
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
    vi.useRealTimers();
    server.listen();
  });

  afterEach(() => {
    server.resetHandlers();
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
    render(<IdeaList />, { wrapper: createWrapper() });

    // TODO: Should be updated depending on the error handling implementation
    expect(await screen.findByText("Error loading ideas")).toBeTruthy();
  });

  it("renders loading state initially", async () => {
    vi.useFakeTimers();
    render(<IdeaList />, { wrapper: createWrapper() });

    expect(screen.getByTestId("loading-skeleton")).toBeTruthy();
  });

  it("renders list of ideas", async () => {
    render(<IdeaList />, { wrapper: createWrapper() });

    const e1 = await screen.findAllByText("Test Idea 1");
    const e2 = await screen.findAllByText("Test Idea 2");

    expect(e1).toBeTruthy();
    expect(e2).toBeTruthy();
  });

  it("renders unapproved ideas when showRejected is checked", async () => {
    render(<IdeaList />, { wrapper: createWrapper() });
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
    render(<IdeaList />, { wrapper: createWrapper() });
    const ideaCard = (await screen.findAllByText("Test Idea 1"))[0];
    fireEvent.click(ideaCard);
    expect(handleOnClick).toHaveBeenCalledOnce;
  });

  it("shows correct number of skeletons when loading", async () => {
    vi.useFakeTimers();
    render(<IdeaList loadingSkeletonCount={3} />, { wrapper: createWrapper() });

    const skeletonContainer = screen.getByTestId("loading-skeleton");
    expect(skeletonContainer.children.length).toBe(3);
  });

  it("matches snapshot", () => {
    const { container } = render(<IdeaList />, { wrapper: createWrapper() });
    expect(container).toMatchSnapshot();
  });
});

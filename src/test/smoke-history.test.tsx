import { render, screen } from "@testing-library/react";
import { describe, beforeEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import History from "@/pages/History";

const { useMealsByDateMock, useMealsByRangeMock, deleteMutateAsyncMock, toastMock } = vi.hoisted(() => ({
  useMealsByDateMock: vi.fn(),
  useMealsByRangeMock: vi.fn(),
  deleteMutateAsyncMock: vi.fn(),
  toastMock: vi.fn(),
}));

vi.mock("@/components/layout/AppLayout", () => ({
  AppLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/ui/calendar", () => ({
  Calendar: () => <div data-testid="calendar" />,
}));

vi.mock("@/hooks/useMeals", () => ({
  useMealsByDate: useMealsByDateMock,
  useMealsByRange: useMealsByRangeMock,
  useDeleteMeal: () => ({ mutateAsync: deleteMutateAsyncMock }),
}));

vi.mock("@/hooks/use-toast", () => ({
  useToast: () => ({ toast: toastMock }),
}));

describe("smoke: history flow", () => {
  beforeEach(() => {
    useMealsByDateMock.mockReset();
    useMealsByRangeMock.mockReset();
    deleteMutateAsyncMock.mockReset();
    toastMock.mockReset();

    useMealsByDateMock.mockReturnValue({
      isLoading: false,
      data: [
        {
          id: "meal-1",
          meal_type: "breakfast",
          total_calories: 300,
          total_protein: 20,
          total_carbs: 25,
          total_fat: 10,
          meal_items: [{ food_name: "Oatmeal", calories: 300 }],
        },
      ],
    });
    useMealsByRangeMock.mockReturnValue({
      isLoading: false,
      data: [
        { id: "meal-1", date: "2026-03-04", total_calories: 300 },
      ],
    });
  });

  it("renders meal history for selected date", () => {
    render(
      <MemoryRouter>
        <History />
      </MemoryRouter>
    );

    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText(/breakfast/i)).toBeInTheDocument();
    expect(screen.getByText("Oatmeal")).toBeInTheDocument();
    expect(screen.getAllByText(/300 kcal/i).length).toBeGreaterThan(0);
  });
});

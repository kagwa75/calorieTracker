import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, beforeEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { format } from "date-fns";
import AddMeal from "@/pages/AddMeal";

const { mutateAsyncMock, navigateMock, toastMock, invokeMock } = vi.hoisted(() => ({
  mutateAsyncMock: vi.fn(),
  navigateMock: vi.fn(),
  toastMock: vi.fn(),
  invokeMock: vi.fn(),
}));

vi.mock("@/components/layout/AppLayout", () => ({
  AppLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/hooks/useMeals", () => ({
  useCreateMeal: () => ({ mutateAsync: mutateAsyncMock, isPending: false }),
}));

vi.mock("@/hooks/use-toast", () => ({
  useToast: () => ({ toast: toastMock }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: {
      invoke: invokeMock,
    },
  },
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe("smoke: manual meal save flow", () => {
  beforeEach(() => {
    mutateAsyncMock.mockReset();
    navigateMock.mockReset();
    toastMock.mockReset();
    invokeMock.mockReset();
    mutateAsyncMock.mockResolvedValue({});
    (import.meta as any).env.VITE_ENABLE_AI_PHOTO_ANALYSIS = "true";
  });

  it("adds a manual item and saves meal", async () => {
    render(
      <MemoryRouter>
        <AddMeal />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/food name/i), {
      target: { value: "Chicken Breast" },
    });
    fireEvent.change(screen.getByPlaceholderText(/cal/i), {
      target: { value: "220" },
    });
    fireEvent.change(screen.getByPlaceholderText(/protein/i), {
      target: { value: "42" },
    });
    fireEvent.change(screen.getByPlaceholderText(/carbs/i), {
      target: { value: "0" },
    });
    fireEvent.change(screen.getByPlaceholderText(/fat/i), {
      target: { value: "5" },
    });

    fireEvent.click(screen.getByRole("button", { name: /add item/i }));
    fireEvent.click(screen.getByRole("button", { name: /save meal/i }));

    await waitFor(() => {
      expect(mutateAsyncMock).toHaveBeenCalledWith({
        mealType: "breakfast",
        date: format(new Date(), "yyyy-MM-dd"),
        items: [
          {
            food_name: "Chicken Breast",
            quantity: 1,
            serving_size: "1 serving",
            calories: 220,
            protein: 42,
            carbs: 0,
            fat: 5,
          },
        ],
      });
    });
  });
});

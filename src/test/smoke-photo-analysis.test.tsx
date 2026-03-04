import { fireEvent, render, waitFor } from "@testing-library/react";
import { describe, beforeEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AddMeal from "@/pages/AddMeal";

const { invokeMock, compressImageMock, toastMock } = vi.hoisted(() => ({
  invokeMock: vi.fn(),
  compressImageMock: vi.fn(),
  toastMock: vi.fn(),
}));

vi.mock("@/components/layout/AppLayout", () => ({
  AppLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/hooks/useMeals", () => ({
  useCreateMeal: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

vi.mock("@/hooks/use-toast", () => ({
  useToast: () => ({ toast: toastMock }),
}));

vi.mock("@/lib/image", () => ({
  compressImage: compressImageMock,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: {
          session: { access_token: "test-access-token" },
        },
      }),
    },
    functions: {
      invoke: invokeMock,
    },
  },
}));

describe("smoke: photo analysis flow", () => {
  beforeEach(() => {
    invokeMock.mockReset();
    compressImageMock.mockReset();
    toastMock.mockReset();

    (import.meta as any).env.VITE_ENABLE_AI_PHOTO_ANALYSIS = "true";

    compressImageMock.mockResolvedValue({
      preview: "data:image/jpeg;base64,abc123",
      base64: "abc123",
      mimeType: "image/jpeg",
    });

    invokeMock.mockResolvedValue({
      data: {
        items: [
          {
            food_name: "Banana",
            quantity: 1,
            serving_size: "1 medium",
            calories: 105,
            protein: 1.3,
            carbs: 27,
            fat: 0.3,
          },
        ],
      },
      error: null,
    });
  });

  it("uploads a photo and invokes analyze-food", async () => {
    const { container } = render(
      <MemoryRouter>
        <AddMeal />
      </MemoryRouter>
    );

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["img"], "meal.jpg", { type: "image/jpeg" });

    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(compressImageMock).toHaveBeenCalled();
      expect(invokeMock).toHaveBeenCalledWith("analyze-food", {
        headers: {
          Authorization: "Bearer test-access-token",
        },
        body: {
          image: "abc123",
          mimeType: "image/jpeg",
          imageBytes: Math.floor(("abc123".length * 3) / 4),
        },
      });
    });
  });
});

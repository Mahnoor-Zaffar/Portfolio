import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ContactForm } from "@/features/contact/ContactForm";
import { trackEvent } from "@/lib/posthog";

vi.mock("@/lib/posthog", () => ({
  trackEvent: vi.fn(),
}));

const mockFetch = vi.fn();

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal("fetch", mockFetch);
  vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "test-key");
  vi.mocked(trackEvent).mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("renders the name, email and message fields", () => {
    render(<ContactForm />);
    expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Tell me about your project/i)).toBeInTheDocument();
  });

  it("shows a validation error when submitted empty", () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("fires contact_form_sent on a successful submit", async () => {
    mockFetch.mockResolvedValue({
      json: () => Promise.resolve({ success: true }),
    });

    render(<ContactForm />);
    fireEvent.change(screen.getByPlaceholderText("Your name"), { target: { value: "Jane" } });
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Tell me about your project/i), {
      target: { value: "Hello, I have a project." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      const mock = vi.mocked(trackEvent);
      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock.mock.calls[0][0]).toBe("contact_form_sent");
      expect(mock.mock.calls[0][1]).toEqual({});
    });
  });

  it("silently rejects submissions that fill the honeypot", () => {
    const { container } = render(<ContactForm />);
    fireEvent.change(screen.getByPlaceholderText("Your name"), { target: { value: "Bot" } });
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "bot@example.com" } });
    fireEvent.change(screen.getByPlaceholderText(/Tell me about your project/i), { target: { value: "Automated message" } });
    const honeypot = container.querySelector<HTMLInputElement>('[name="botcheck"]');
    expect(honeypot).not.toBeNull();
    fireEvent.change(honeypot!, { target: { value: "filled" } });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(mockFetch).not.toHaveBeenCalled();
    expect(trackEvent).not.toHaveBeenCalled();
  });
});

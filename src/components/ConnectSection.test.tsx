import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ConnectSection from "./ConnectSection";

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));

vi.mock("@emailjs/browser", () => ({
  default: { send: sendMock },
}));

const fillForm = () => {
  fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Ada Lovelace" } });
  fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText(/^subject/i), { target: { value: "Let's collaborate" } });
};

describe("ConnectSection", () => {
  beforeEach(() => {
    sendMock.mockReset();
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("adds a hover label to each social icon", () => {
    render(<ConnectSection />);
    const socialLinks = screen.getByRole("navigation", { name: "Social links" });

    expect(
      Array.from(socialLinks.querySelectorAll(".social-link-tooltip")).map((tooltip) => tooltip.textContent),
    ).toEqual(["GitHub", "Instagram", "LinkedIn", "Behance"]);
  });

  it("renders a decorative pixel grid inside the send button", () => {
    render(<ConnectSection />);
    const sendButton = screen.getByRole("button", { name: /send/i });
    const pixelGrid = sendButton.querySelector('[aria-hidden="true"]');

    expect(pixelGrid).toBeInTheDocument();
    expect(pixelGrid?.children).toHaveLength(32);
    expect(sendButton.querySelectorAll(".send-button-pixel")).toHaveLength(32);
    expect(sendButton.querySelectorAll(".send-button-content")).toHaveLength(2);
    expect(sendButton.querySelector(".send-button-pixel")).toHaveStyle("--pixel-column: 0");
    expect(sendButton.querySelector(".send-button-pixel")).toHaveStyle("--pixel-row: 0");
    expect(sendButton.querySelectorAll(".send-button-pixel")[7]).toHaveStyle("--pixel-column: 7");
    expect(sendButton.querySelectorAll(".send-button-pixel")[8]).toHaveStyle("--pixel-column: 0");
    expect(sendButton.querySelectorAll(".send-button-pixel")[8]).toHaveStyle("--pixel-row: 1");
  });

  it("shows validation errors and does not send when required fields are empty", () => {
    render(<ConnectSection />);
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Subject is required")).toBeInTheDocument();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("keeps the form in place and shows Sent with a checkmark in the button", async () => {
    sendMock.mockResolvedValueOnce({ status: 200, text: "OK" });
    render(<ConnectSection />);

    fillForm();
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    await waitFor(() => expect(sendMock).toHaveBeenCalledTimes(1));
    expect(sendMock).toHaveBeenCalledWith(
      "service_test",
      "template_test",
      { name: "Ada Lovelace", subject: "Let's collaborate", email: "ada@example.com" },
      { publicKey: "public_test" },
    );

    const sentButton = await screen.findByRole("button", { name: "Sent" });
    expect(screen.getByRole("form", { name: "Contact form" })).toBeInTheDocument();
    expect(screen.getByLabelText(/^name/i)).toHaveValue("Ada Lovelace");
    expect(screen.getByLabelText(/^email/i)).toHaveValue("ada@example.com");
    expect(screen.getByLabelText(/^subject/i)).toHaveValue("Let's collaborate");
    expect(sentButton.querySelector("svg.lucide-check")).toBeInTheDocument();
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
  });

  it("keeps the form visible and explains when EmailJS is not configured", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "");

    render(<ConnectSection />);

    expect(screen.getByRole("form", { name: "Contact form" })).toBeInTheDocument();
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByText(/emailjs is not configured in this build/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "dhirendraxd@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:dhirendraxd@gmail.com",
    );
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("silently skips the real send when the honeypot is filled", async () => {
    render(<ConnectSection />);

    fillForm();
    fireEvent.change(screen.getByLabelText("Company"), { target: { value: "spambot inc" } });
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByRole("button", { name: "Sent" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Contact form" })).toBeInTheDocument();
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("shows an error message with a mailto fallback when EmailJS fails", async () => {
    sendMock.mockRejectedValueOnce(new Error("network error"));
    render(<ConnectSection />);

    fillForm();
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByText(/something went wrong sending your message/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "dhirendraxd@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:dhirendraxd@gmail.com",
    );
  });
});

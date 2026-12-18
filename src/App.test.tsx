import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

// jsdom exposes the dialog element but does not implement its native modal methods.
HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function () {
  this.open = false;
};

describe("Carta Vespa Hive", () => {
  it("connects the studio's work, services, and project inquiries", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Cross-pollination" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute("href", "#work");
    expect(screen.getByText("Diagrams & visual systems")).toBeVisible();
    expect(screen.getByText("Characters & artifacts")).toBeVisible();
    expect(screen.getByText("Websites & prototypes")).toBeVisible();
    expect(screen.getByRole("link", { name: "pheroh@cartavespahive.com" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:pheroh@cartavespahive.com/),
    );
  });

  it("lets a visitor inspect the drawing, cycle the parts and return to the drawing", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Linework" }));
    expect(screen.getByRole("img", { name: /Technical line study/ })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Inspect wing membrane" }));
    expect(screen.getByRole("heading", { name: "Wing membrane" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Next detail" }));
    expect(screen.getByRole("heading", { name: "Segmented shell" })).toBeVisible();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("button", { name: "Next detail" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Linework" })).toHaveAttribute("aria-pressed", "true");
  });

  it("opens a project from the index and follows the details across images", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Index" }));
    await user.click(screen.getByRole("button", { name: "View Emergent Exoskeletons" }));
    const gallery = within(screen.getByRole("dialog", { name: "Emergent Exoskeletons" }));
    expect(gallery.getByText(/garment studies/)).toBeVisible();
    await user.click(gallery.getByRole("button", { name: "Zoom" }));
    expect(gallery.getByRole("button", { name: "Fit artwork" })).toBeVisible();
    await user.keyboard("{ArrowRight}");
    expect(gallery.getByText(/thick, fibrous edge/)).toBeVisible();
    expect(gallery.getByRole("button", { name: "Enlarge artwork" })).toBeVisible();
    await user.click(gallery.getByRole("button", { name: "Close project" }));
    await user.click(screen.getByRole("button", { name: "View UBSESS" }));
    expect(screen.getByText(/community votes/i)).toBeVisible();
  });

  it("preserves the user’s blueprint independently of the editable example", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByText("Open the blueprint workbench"));
    const name = () => screen.getByRole("textbox", { name: "System name" });
    expect(name()).toHaveValue("Vespa wing assembly");
    await user.click(screen.getByRole("button", { name: "My blueprint" }));
    expect(name()).toHaveValue("");
    await user.type(name(), "Release workflow");
    await user.click(screen.getByRole("button", { name: "Add a part" }));
    await user.type(screen.getByRole("textbox", { name: "Part name" }), "Design");
    await user.click(screen.getByRole("button", { name: "Wasp example" }));
    expect(name()).toHaveValue("Vespa wing assembly");
    await user.click(screen.getByRole("button", { name: "My blueprint" }));
    expect(name()).toHaveValue("Release workflow");
    expect(screen.getByRole("textbox", { name: "Part name" })).toHaveValue("Design");
    expect(screen.getByRole("button", { name: "Download blueprint" })).toBeVisible();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Tooltip from "@/widgets/tooltip/ui/Tooltip";

describe("Tooltip", () => {
	it("opens and closes an uncontrolled tooltip from its trigger", () => {
		render(<Tooltip trigger="Help" content="Tooltip content" />);

		const trigger = screen.getByRole("button", { name: "Help" });
		expect(trigger).toHaveAttribute("aria-expanded", "false");

		fireEvent.click(trigger);

		expect(trigger).toHaveAttribute("aria-expanded", "true");
		expect(trigger).toHaveAttribute("aria-describedby");
		expect(screen.getByRole("tooltip")).toHaveTextContent("Tooltip content");

		fireEvent.click(trigger);

		expect(trigger).toHaveAttribute("aria-expanded", "false");
		expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
	});

	it("dismisses an uncontrolled tooltip on outside click and Escape", () => {
		render(
			<>
				<Tooltip trigger="Help" content="Tooltip content" />
				<button type="button">Outside</button>
			</>,
		);

		const trigger = screen.getByRole("button", { name: "Help" });
		fireEvent.click(trigger);
		fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }));
		expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

		fireEvent.click(trigger);
		fireEvent.keyDown(document, { key: "Escape" });
		expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
	});

	it("notifies controlled consumers without changing the externally supplied state", () => {
		const onOpenChange = vi.fn();
		const { rerender } = render(
			<Tooltip
				open={true}
				onOpenChange={onOpenChange}
				trigger="Help"
				content="Tooltip content"
			/>,
		);

		fireEvent.click(screen.getByRole("button", { name: "Help" }));
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(screen.getByRole("tooltip")).toBeInTheDocument();

		fireEvent.pointerDown(document.body);
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(screen.getByRole("tooltip")).toBeInTheDocument();

		fireEvent.keyDown(document, { key: "Escape" });
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(screen.getByRole("tooltip")).toBeInTheDocument();

		rerender(
			<Tooltip
				open={false}
				onOpenChange={onOpenChange}
				trigger="Help"
				content="Tooltip content"
			/>,
		);
		expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
	});

	it("does not register document dismissal listeners without a trigger", () => {
		const addEventListener = vi.spyOn(document, "addEventListener");

		render(<Tooltip open={true} content="Tooltip content" />);

		expect(addEventListener).not.toHaveBeenCalledWith(
			"pointerdown",
			expect.any(Function),
		);
		expect(addEventListener).not.toHaveBeenCalledWith(
			"keydown",
			expect.any(Function),
		);

		addEventListener.mockRestore();
	});
});

import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { useEffect } from "react";
import { toast as reactToast } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	clearToastCooldown,
	showErrorToast,
	showSuccessToast,
	showToast,
} from "@/features/show-toast-with-cooldown/model/showToast";
import { TOAST_DURATION } from "@/features/show-toast-with-cooldown/model/toast";
import { CustomToastContainer } from "@/widgets/toast-surface/ui/ToastSurface";

function renderToastContainer(limit = 5) {
	return render(<CustomToastContainer autoClose={false} limit={limit} />);
}

function showWithId(id: string, message: string) {
	act(() => {
		showToast(message, { toastId: id, autoClose: false });
	});
}

function closeToastFor(message: string) {
	const toastElement = screen.getByText(message).closest('[role="alert"]');
	expect(toastElement).not.toBeNull();
	const closeButton = within(toastElement as HTMLElement).getByRole("button", {
		name: "Close notification",
	});
	fireEvent.click(closeButton);
	return toastElement as HTMLElement;
}

afterEach(() => {
	act(() => {
		reactToast.dismiss();
	});
	clearToastCooldown();
	vi.useRealTimers();
});

describe("toast behavior", () => {
	it("T1: shows one toast with its message and configured styling", () => {
		renderToastContainer();
		showWithId("t1", "One error");

		const alert = screen.getByRole("alert");
		expect(alert).toHaveTextContent("One error");
		for (const className of [
			"bg-gray-800",
			"text-stone-300",
			"text-center",
			"wrap-anywhere",
		]) {
			expect(alert.className).toContain(className);
		}
	});

	it("T2: shows two distinct errors as separate stacked toasts", () => {
		renderToastContainer();
		act(() => {
			showErrorToast("Error A", { toastId: "t2-a", autoClose: false });
			showErrorToast("Error B", { toastId: "t2-b", autoClose: false });
		});

		const alerts = screen.getAllByRole("alert");
		expect(alerts).toHaveLength(2);
		expect(alerts[0]).not.toContainElement(alerts[1]);
		expect(alerts[1]).not.toContainElement(alerts[0]);
		expect(alerts[0].className).toContain("mb-3");
		expect(alerts[1].className).toContain("mb-3");
	});

	it("T3: suppresses the same error while its cooldown is active", () => {
		renderToastContainer();
		let firstShown = false;
		let secondShown = true;
		act(() => {
			firstShown = showErrorToast("Repeated failure", {
				toastId: "t3",
				autoClose: false,
			});
			secondShown = showErrorToast("Repeated failure", {
				toastId: "t3",
				autoClose: false,
			});
		});

		expect(firstShown).toBe(true);
		expect(secondShown).toBe(false);
		expect(screen.getAllByText("Repeated failure")).toHaveLength(1);
	});

	it("T4: allows the same error again after the cooldown expires", () => {
		vi.useFakeTimers();
		renderToastContainer();
		showWithId("t4", "Retryable error");
		closeToastFor("Retryable error");
		act(() => vi.advanceTimersByTime(TOAST_DURATION));

		let shownAfterCooldown = false;
		act(() => {
			shownAfterCooldown = showToast("Retryable error", {
				toastId: "t4",
				autoClose: false,
			});
		});
		expect(shownAfterCooldown).toBe(true);
		expect(screen.getAllByText("Retryable error")).toHaveLength(1);
	});

	it("T5: allows independent errors from different callers", () => {
		function ComponentA() {
			useEffect(() => {
				showErrorToast("Profile save failed", {
					toastId: "t5-profile",
					autoClose: false,
				});
			}, []);
			return null;
		}
		function ComponentB() {
			useEffect(() => {
				showErrorToast("Wallet load failed", {
					toastId: "t5-wallet",
					autoClose: false,
				});
			}, []);
			return null;
		}
		render(
			<>
				<CustomToastContainer autoClose={false} />
				<ComponentA />
				<ComponentB />
			</>,
		);

		expect(screen.getByText("Profile save failed")).toBeInTheDocument();
		expect(screen.getByText("Wallet load failed")).toBeInTheDocument();
	});

	it("T6: shows Error B while Error A has a separate cooldown", () => {
		renderToastContainer();
		act(() => {
			showErrorToast("Error A", { toastId: "t6-a", autoClose: false });
			showErrorToast("Error B", { toastId: "t6-b", autoClose: false });
		});

		expect(screen.getAllByRole("alert")).toHaveLength(2);
		expect(screen.getByText("Error B")).toBeInTheDocument();
	});

	it("T7: dismisses a toast automatically after its timeout", async () => {
		renderToastContainer();
		act(() => {
			showToast("Auto dismiss", {
				toastId: "t7",
				autoClose: 50,
			});
		});
		const alert = screen.getByRole("alert");
		const progressBar = within(alert).getByRole("progressbar", {
			name: "notification timer",
		});
		expect(alert).toHaveAttribute("data-in", "true");
		expect(progressBar).toHaveStyle({ animationDuration: "50ms" });
		await new Promise((resolve) => setTimeout(resolve, 60));
		// JSDOM does not run CSS animations, so dispatch their completion event.
		fireEvent.animationEnd(progressBar);
		expect(alert).toHaveAttribute("data-in", "false");
	});

	it("T8: closes immediately when the close button is pressed", () => {
		renderToastContainer();
		showWithId("t8", "Close me");

		const alert = closeToastFor("Close me");
		expect(alert).toHaveAttribute("data-in", "false");
	});

	it("T9: stays dismissed when closed before the auto-dismiss timer", () => {
		vi.useFakeTimers();
		renderToastContainer();
		act(() => {
			showToast("Early close", { toastId: "t9", autoClose: 2000 });
		});
		const alert = closeToastFor("Early close");
		act(() => vi.advanceTimersByTime(1000));

		expect(alert).toHaveAttribute("data-in", "false");
		expect(
			document.querySelectorAll('.Toastify__toast[data-in="true"]'),
		).toHaveLength(0);
	});

	it("T10: does not reopen a dismissed error during its cooldown", () => {
		vi.useFakeTimers();
		renderToastContainer();
		showWithId("t10", "Dismissed error");
		closeToastFor("Dismissed error");

		let shownAgain = true;
		act(() => {
			shownAgain = showErrorToast("Dismissed error", {
				toastId: "t10",
				autoClose: false,
			});
		});
		expect(shownAgain).toBe(false);
	});

	it("T11: allows a dismissed error again after its cooldown", () => {
		vi.useFakeTimers();
		renderToastContainer();
		showWithId("t11", "Dismiss then retry");
		closeToastFor("Dismiss then retry");
		act(() => vi.advanceTimersByTime(TOAST_DURATION));

		let shownAgain = false;
		act(() => {
			shownAgain = showErrorToast("Dismiss then retry", {
				toastId: "t11",
				autoClose: false,
			});
		});
		expect(shownAgain).toBe(true);
	});

	it("T12: dismisses only the selected toast", () => {
		renderToastContainer();
		act(() => {
			showErrorToast("Keep this toast", {
				toastId: "t12-keep",
				autoClose: false,
			});
			showErrorToast("Close this toast", {
				toastId: "t12-close",
				autoClose: false,
			});
		});

		const closed = closeToastFor("Close this toast");
		const remaining = screen
			.getByText("Keep this toast")
			.closest('[role="alert"]');
		expect(closed).toHaveAttribute("data-in", "false");
		expect(remaining).toHaveAttribute("data-in", "true");
	});

	it.todo("T13: reloads the page and confirms in-memory toasts are gone");

	it("T14: keeps multiple toast nodes as separated siblings", () => {
		renderToastContainer();
		act(() => {
			showToast("Stack one", { toastId: "t14-1", autoClose: false });
			showToast("Stack two", { toastId: "t14-2", autoClose: false });
		});
		const alerts = screen.getAllByRole("alert");
		expect(alerts).toHaveLength(2);
		expect(alerts[0].parentElement).toBe(alerts[1].parentElement);
		expect(alerts[0].className).toContain("mb-3");
	});

	it("T15: wraps a long message without dropping its content", () => {
		renderToastContainer();
		const message = `This message is long. ${"long text ".repeat(200)}`;
		showWithId("t15", message);
		const alert = screen.getByRole("alert");
		expect(alert).toHaveTextContent(message);
		expect(alert.className).toContain("wrap-anywhere");
	});

	it("T16: renders markup-like text as text instead of creating an element", () => {
		renderToastContainer();
		const message = '<script>alert("xss")</script> & <b>special</b>';
		showWithId("t16", message);

		expect(screen.getByText(message)).toBeInTheDocument();
		expect(document.querySelector('[role="alert"] script')).toBeNull();
		expect(document.querySelector('[role="alert"] b')).toBeNull();
	});

	it("T17: applies distinct success and error toast styles", () => {
		renderToastContainer();
		act(() => {
			showErrorToast("Error style", { toastId: "t17-error", autoClose: false });
			showSuccessToast("Success style", {
				toastId: "t17-success",
				autoClose: false,
			});
		});

		expect(
			screen.getByText("Error style").closest('[role="alert"]'),
		).toHaveClass("Toastify__toast--error");
		expect(
			screen.getByText("Success style").closest('[role="alert"]'),
		).toHaveClass("Toastify__toast--success");
	});

	it("T18: limits visible toasts during a 50-message error flood", () => {
		renderToastContainer(5);
		act(() => {
			for (let index = 0; index < 50; index += 1) {
				showErrorToast(`Flood error ${index}`, {
					toastId: `t18-${index}`,
					autoClose: false,
				});
			}
		});

		expect(screen.getAllByRole("alert")).toHaveLength(5);
		expect(screen.getByText("Flood error 0")).toBeInTheDocument();
		expect(screen.queryByText("Flood error 49")).not.toBeInTheDocument();
	});

	it.todo(
		"T19: triggers a new toast during enter or exit animation without visual glitches",
	);
	it.todo(
		"T20: disconnects the network and verifies repeated failures stay rate limited",
	);

	it("T21: ignores an empty error message", () => {
		renderToastContainer();
		let shown = true;
		act(() => {
			shown = showErrorToast("   ", { toastId: "t21" });
		});
		expect(shown).toBe(false);
		expect(screen.queryByRole("alert")).not.toBeInTheDocument();
	});

	it("T22: ignores null and undefined messages", () => {
		renderToastContainer();
		let nullShown = true;
		let undefinedShown = true;
		act(() => {
			nullShown = showErrorToast(null, { toastId: "t22-null" });
			undefinedShown = showErrorToast(undefined, {
				toastId: "t22-undefined",
			});
		});
		expect(nullShown).toBe(false);
		expect(undefinedShown).toBe(false);
		expect(screen.queryByRole("alert")).not.toBeInTheDocument();
	});

	it("T23: handles a message over 1000 characters", () => {
		renderToastContainer();
		const message = "x".repeat(1200);
		showWithId("t23", message);
		expect(screen.getByRole("alert")).toHaveTextContent(message);
		expect(screen.getByRole("alert").className).toContain("wrap-anywhere");
	});

	it("T24: shows a queued toast after a slot opens at the visible limit", async () => {
		renderToastContainer(5);
		act(() => {
			for (let index = 0; index < 6; index += 1) {
				showToast(`Limited ${index}`, {
					toastId: `t24-${index}`,
					autoClose: false,
				});
			}
		});
		expect(screen.getAllByRole("alert")).toHaveLength(5);
		expect(screen.queryByText("Limited 5")).not.toBeInTheDocument();

		const firstAlert = screen.getByText("Limited 0").closest('[role="alert"]');
		expect(firstAlert).not.toBeNull();
		fireEvent.click(
			within(firstAlert as HTMLElement).getByRole("button", {
				name: "Close notification",
			}),
		);
		fireEvent.animationEnd(firstAlert as HTMLElement);

		expect(await screen.findByText("Limited 5")).toBeInTheDocument();
		expect(screen.getAllByRole("alert")).toHaveLength(5);
	});

	it("T25: deduplicates simultaneous async calls for the same error ID", async () => {
		renderToastContainer();
		const triggerFromAsyncCall = async () => {
			await Promise.resolve();
			let shown = false;
			act(() => {
				shown = showErrorToast("Simultaneous error", {
					toastId: "t25",
					autoClose: false,
				});
			});
			return shown;
		};
		const results = await Promise.all([
			triggerFromAsyncCall(),
			triggerFromAsyncCall(),
		]);
		expect(results).toEqual([true, false]);
		expect(screen.getAllByText("Simultaneous error")).toHaveLength(1);
	});

	it("T26: provides a tappable close button with a separate hit target", () => {
		renderToastContainer();
		showWithId("t26", "Tap to close");
		const alert = screen.getByRole("alert");
		const button = within(alert).getByRole("button", {
			name: "Close notification",
		});
		expect(button.className).toContain("h-[25px]");
		expect(button.className).toContain("w-[25px]");
		fireEvent.click(button);
		expect(alert).toHaveAttribute("data-in", "false");
	});

	it("T27: exposes a polite live region and alert role", () => {
		renderToastContainer();
		showWithId("t27", "Announce this");
		expect(document.querySelector(".Toastify")).toHaveAttribute(
			"aria-live",
			"polite",
		);
		expect(screen.getByRole("alert")).toHaveTextContent("Announce this");
	});

	it("T28: makes the close button keyboard focusable and named", () => {
		renderToastContainer();
		showWithId("t28", "Keyboard close");
		const button = screen.getByRole("button", {
			name: "Close notification",
		});
		button.focus();
		expect(button.tabIndex).toBe(0);
		expect(document.activeElement).toBe(button);
	});

	it.todo(
		"T29: checks toast visibility and obstruction on a small mobile screen",
	);
	it.todo(
		"T30: checks toast positioning on desktop multi-monitor and high-DPI displays",
	);
	it.todo(
		"T31: verifies behavior and styling in Chrome, Firefox, Safari, and Edge",
	);

	it("T32: uses the dark toast theme with the app's readable surface colors", () => {
		renderToastContainer();
		showWithId("t32", "Dark theme");
		const alert = screen.getByRole("alert");
		expect(alert.className).toContain("Toastify__toast-theme--dark");
		expect(alert.className).toContain("bg-gray-800");
		expect(alert.className).toContain("text-stone-300");
	});

	it("T33: displays localized error text without changing it", () => {
		renderToastContainer();
		act(() => {
			showErrorToast("कनेक्शन विफल हुआ", {
				toastId: "t33-hi",
				autoClose: false,
			});
			showErrorToast("La connexion a échoué", {
				toastId: "t33-fr",
				autoClose: false,
			});
		});
		expect(screen.getByText("कनेक्शन विफल हुआ")).toBeInTheDocument();
		expect(screen.getByText("La connexion a échoué")).toBeInTheDocument();
	});

	it.todo(
		"T34: enables OS reduced-motion and verifies toast animation is disabled",
	);

	it("T35: does not move focus when an interactive toast appears", () => {
		renderToastContainer();
		const input = document.createElement("input");
		const onRetry = vi.fn();
		document.body.append(input);
		input.focus();
		act(() => {
			showToast(
				<button type="button" onClick={onRetry}>
					Retry
				</button>,
				{ toastId: "t35", autoClose: false },
			);
		});
		expect(document.activeElement).toBe(input);
		fireEvent.click(screen.getByRole("button", { name: "Retry" }));
		expect(onRetry).toHaveBeenCalledOnce();
		input.remove();
	});
});

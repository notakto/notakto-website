import type { Shortcut } from "@/entities/shortcut/model/types";

export const PAGE_SHORTCUTS: Record<string, Shortcut[]> = {
	"/": [
		{ key: "Esc", action: "Close the modal" },
		{ key: "Q", action: "Open keyboard shortcuts" },
		{ key: "T", action: "Open tutorial" },
		{ key: "S", action: "Adjust sound" },
		{ key: "P", action: "Open Profile" },
	],
	"/vs-player": [
		{ key: "Esc", action: "Close the modal" },
		{ key: "M", action: "Go to main menu" },
		{ key: "R", action: "Reset the game" },
		{ key: "C", action: "Open game configuration" },
		{ key: "N", action: "Toggle player names" },
		{ key: "S", action: "Adjust sound" },
		{ key: "Q", action: "Open keyboard shortcuts" },
	],
	"/vs-computer": [
		{ key: "Esc", action: "Close the modal" },
		{ key: "M", action: "Go to main menu" },
		{ key: "R", action: "Reset the game" },
		{ key: "C", action: "Open game configuration" },
		{ key: "S", action: "Adjust sound" },
		{ key: "D", action: "Open difficulty level" },
		{ key: "Q", action: "Open keyboard shortcuts" },
		{ key: "P", action: "Open Profile" },
	],
};

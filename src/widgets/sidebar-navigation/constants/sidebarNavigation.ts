import type { SidebarNavItem } from "@/widgets/sidebar-nav-link/ui/SidebarNavLink";

type GameModalAction =
	| "resetConfirmation"
	| "boardConfig"
	| "difficulty"
	| "names"
	| "exitConfirmation";

interface GameButton {
	label: string;
	icon: string;
	modal: GameModalAction;
}
type ModalAction =
	| "buyCoins"
	| "tutorial"
	| "soundConfig"
	| "shortcut"
	| "profile"
	| "leaderboard";

export const WALLET_ITEMS: {
	label: string;
	icon: string;
	modal: ModalAction;
}[] = [{ label: "BUY COINS", icon: "$", modal: "buyCoins" }];

export const GAME_BUTTONS: Record<string, GameButton[]> = {
	"/vs-player": [
		{ label: "RESET", icon: "R", modal: "resetConfirmation" },
		{ label: "CONFIG", icon: "C", modal: "boardConfig" },
		{ label: "NAMES", icon: "N", modal: "names" },
		{ label: "EXIT TO MENU", icon: "X", modal: "exitConfirmation" },
	],
	"/vs-computer": [
		{ label: "RESET", icon: "R", modal: "resetConfirmation" },
		{ label: "CONFIG", icon: "C", modal: "boardConfig" },
		{ label: "AI LEVEL", icon: "D", modal: "difficulty" },
		{ label: "EXIT TO MENU", icon: "X", modal: "exitConfirmation" },
	],
	"/live-match": [
		{ label: "EXIT TO MENU", icon: "X", modal: "exitConfirmation" },
	],
};

export const NAV_ITEMS: SidebarNavItem[] = [
	{ href: "/vs-computer", label: "VS CPU", icon: ">" },
	{ href: "/vs-player", label: "VS PLAYER", icon: "+" },
	{ href: "/live-match", label: "LIVE", icon: "#" },
	{ href: "/downloads", label: "DOWNLOADS", icon: "=" },
	{
		href: "https://github.com/notakto/notakto-website/issues",
		label: "BUG REPORT",
		icon: "!",
		external: true,
	},
];

export const MODAL_ITEMS: {
	label: string;
	icon: string;
	modal: ModalAction;
}[] = [
	{ label: "TUTORIAL", icon: "?", modal: "tutorial" },
	{ label: "SOUND", icon: "~", modal: "soundConfig" },
	{ label: "SHORTCUTS", icon: "K", modal: "shortcut" },
	{ label: "PROFILE", icon: "@", modal: "profile" },
	{ label: "LEADERBOARD", icon: "§", modal: "leaderboard" },
];

export const GAME_PAGES = ["/vs-player", "/vs-computer", "/live-match"];

"use client";

import { CircleHelp } from "lucide-react";
import { useShortcutsEnabled } from "@/features/use-keyboard-shortcuts/model/shortcutsEnabledStore";
import { ToggleButton } from "@/widgets/toggle-button/ui/ToggleButton";
import Tooltip from "@/widgets/tooltip/ui/Tooltip";

export default function ShortcutToggle() {
	const enabled = useShortcutsEnabled((s) => s.enabled);
	const setShortcutsEnabled = useShortcutsEnabled((s) => s.setShortcutsEnabled);

	return (
		<div className="flex items-center gap-2">
			<ToggleButton
				checked={enabled}
				onChange={setShortcutsEnabled}
				label="Turn keyboard shortcuts on or off"
				onLabel="Shortcuts are on"
				offLabel="Shortcuts are off"
			/>

			<Tooltip
				trigger={<CircleHelp size={18} />}
				triggerAriaLabel="How keyboard shortcuts work"
				triggerClassName="p-2 -m-2 text-stone-300/70 hover:text-yellow-500 transition-colors cursor-pointer"
				wrapperClassName="relative inline-flex"
				contentClassName="absolute right-0 top-full mt-3 w-[min(20rem,80vw)] z-20 bg-gray-800 pixel-border p-3 sm:p-4 text-left text-xs normal-case tracking-normal leading-relaxed text-stone-300"
				content={
					<>
						<p className="uppercase tracking-widest text-yellow-500 mb-2">
							Keyboard Shortcuts
						</p>
						<p className="text-stone-300/80">
							Turn keyboard shortcuts on or off. When disabled, only the Escape
							key remains active.
						</p>
					</>
				}
			/>
		</div>
	);
}

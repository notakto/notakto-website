"use client";

import { CircleHelp } from "lucide-react";
import Tooltip from "@/widgets/tooltip/ui/Tooltip";

export function LeaderboardInfo() {
	return (
		<Tooltip
			trigger={<CircleHelp size={18} />}
			triggerAriaLabel="How the leaderboard is ranked"
			triggerClassName="p-2 -m-2 text-stone-300/70 hover:text-yellow-500 transition-colors cursor-pointer"
			wrapperClassName="relative inline-flex"
			contentClassName="absolute right-0 top-full mt-3 w-[min(20rem,80vw)] z-20 bg-gray-800 pixel-border p-3 sm:p-4 text-left text-xs normal-case tracking-normal leading-relaxed text-stone-300"
			content={
				<>
					<p className="uppercase tracking-widest text-yellow-500 mb-2">
						How ranking works
					</p>

					<ul className="space-y-2 list-disc pl-4 text-stone-300/80">
						<li>
							Ties share the same rank and the next rank is skipped (1, 1, 3).
						</li>
						<li>Tied players are sorted alphabetically by username.</li>
					</ul>
				</>
			}
		/>
	);
}

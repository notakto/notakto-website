"use client";

import clsx from "clsx";
import {
	type CSSProperties,
	type ReactNode,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";

interface TooltipProps {
	trigger?: ReactNode;
	content: ReactNode;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	triggerAriaLabel?: string;
	wrapperClassName?: string;
	triggerClassName?: string;
	contentClassName?: string;
	contentStyle?: CSSProperties;
	contentRole?: "tooltip" | "dialog";
	dismissOnOutsideClick?: boolean;
	dismissOnEscape?: boolean;
}

export default function Tooltip({
	trigger,
	content,
	open,
	onOpenChange,
	triggerAriaLabel,
	wrapperClassName,
	triggerClassName,
	contentClassName,
	contentStyle,
	contentRole = "tooltip",
	dismissOnOutsideClick = true,
	dismissOnEscape = true,
}: TooltipProps) {
	const [internalOpen, setInternalOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const tooltipId = useId();

	const isControlled = open !== undefined;
	const isOpen = isControlled ? open : internalOpen;
	const hasTrigger = Boolean(trigger);

	const handleOpenChange = useCallback(
		(nextOpen: boolean) => {
			if (!isControlled) {
				setInternalOpen(nextOpen);
			}

			onOpenChange?.(nextOpen);
		},
		[isControlled, onOpenChange],
	);

	useEffect(() => {
		if (
			!isOpen ||
			!hasTrigger ||
			(!dismissOnOutsideClick && !dismissOnEscape)
		) {
			return;
		}

		const handlePointerDown = (event: PointerEvent) => {
			if (
				dismissOnOutsideClick &&
				wrapperRef.current &&
				event.target instanceof Node &&
				!wrapperRef.current.contains(event.target)
			) {
				handleOpenChange(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (dismissOnEscape && event.key === "Escape") {
				handleOpenChange(false);
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [
		isOpen,
		hasTrigger,
		dismissOnOutsideClick,
		dismissOnEscape,
		handleOpenChange,
	]);

	const tooltipContent = isOpen ? (
		<div
			id={tooltipId}
			role={contentRole}
			className={contentClassName}
			style={contentStyle}>
			{content}
		</div>
	) : null;

	if (!trigger) {
		return tooltipContent;
	}

	return (
		<div
			ref={wrapperRef}
			className={clsx("relative inline-flex", wrapperClassName)}>
			<button
				type="button"
				onClick={() => handleOpenChange(!isOpen)}
				aria-label={triggerAriaLabel}
				aria-expanded={isOpen}
				aria-controls={isOpen ? tooltipId : undefined}
				aria-describedby={
					isOpen && contentRole === "tooltip" ? tooltipId : undefined
				}
				aria-haspopup={contentRole === "dialog" ? "dialog" : undefined}
				className={triggerClassName}>
				{trigger}
			</button>

			{tooltipContent}
		</div>
	);
}

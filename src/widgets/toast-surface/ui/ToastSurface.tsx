"use client";

import type { ToastContainerProps } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { TOAST_DURATION } from "@/features/show-toast-with-cooldown/model/toast";
import ToastCloseButton from "@/widgets/toast-close-button/ui/ToastCloseButton";

interface CustomToastContainerProps
	extends Omit<ToastContainerProps, "toastClassName"> {
	toastClassName?: ToastContainerProps["toastClassName"];
}

export function CustomToastContainer({
	position = "top-center",
	autoClose = TOAST_DURATION,
	hideProgressBar = false,
	newestOnTop = false,
	closeOnClick = false,
	pauseOnFocusLoss = false,
	draggable = true,
	pauseOnHover = true,
	limit = 5,
	toastClassName,
	...rest
}: CustomToastContainerProps = {}) {
	const resolveToastClassName: NonNullable<
		ToastContainerProps["toastClassName"]
	> = (info) => {
		const customClassName =
			typeof toastClassName === "function"
				? toastClassName(info)
				: toastClassName;
		const appClassName =
			"notakto-toast px-4 flex items-center justify-center relative mt-10 sm:mt-0 text-[10px] text-center w-[calc(100vw-2rem)] max-w-[400px] wrap-anywhere bg-gray-800 text-stone-300 border-3 border-gray-700 py-3 shadow-[3px_3px_0_var(--color-slate-950)] tracking-wider mb-3";

		return [info?.defaultClassName, appClassName, customClassName]
			.filter(Boolean)
			.join(" ");
	};

	return (
		<ToastContainer
			position={position}
			autoClose={autoClose}
			hideProgressBar={hideProgressBar}
			newestOnTop={newestOnTop}
			closeOnClick={closeOnClick}
			pauseOnFocusLoss={pauseOnFocusLoss}
			draggable={draggable}
			pauseOnHover={pauseOnHover}
			closeButton={(props) => (
				<ToastCloseButton closeToast={props.closeToast} />
			)}
			limit={limit}
			theme="dark"
			aria-label="Notifications"
			toastClassName={resolveToastClassName}
			className="pb-2"
			{...rest}
		/>
	);
}

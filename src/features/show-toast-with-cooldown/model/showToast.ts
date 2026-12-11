import {
	type Id,
	toast as reactToast,
	type ToastContent,
	type ToastOptions,
	type TypeOptions,
} from "react-toastify";
import { TOAST_DURATION } from "@/features/show-toast-with-cooldown/model/toast";

const cooldowns = new Map<Id, ReturnType<typeof setTimeout>>();
let generatedToastId = 0;

function dispatchToast(
	content: ToastContent | null | undefined,
	options: ToastOptions,
	type: TypeOptions,
): boolean {
	if (content == null || (typeof content === "string" && !content.trim())) {
		return false;
	}

	const id =
		options.toastId ??
		(typeof content === "string"
			? `${type}:${content}`
			: `${type}:generated-${++generatedToastId}`);

	if (cooldowns.has(id) || reactToast.isActive(id)) return false;

	const timer = setTimeout(() => cooldowns.delete(id), TOAST_DURATION);
	cooldowns.set(id, timer);

	reactToast(content, {
		...options,
		toastId: id,
		type,
		autoClose: options.autoClose ?? TOAST_DURATION,
	});

	return true;
}

export function showToast(
	content: ToastContent | null | undefined,
	options: ToastOptions = {},
): boolean {
	return dispatchToast(content, options, options.type ?? "default");
}

export function showErrorToast(
	content: ToastContent | null | undefined,
	options: ToastOptions = {},
): boolean {
	return dispatchToast(content, options, "error");
}

export function showSuccessToast(
	content: ToastContent | null | undefined,
	options: ToastOptions = {},
): boolean {
	return dispatchToast(content, options, "success");
}

export function dismissToast(id: Id): void {
	reactToast.dismiss(id);
	clearToastCooldown(id);
}

export function clearToastCooldown(id?: Id): void {
	if (id !== undefined) {
		const timer = cooldowns.get(id);
		if (timer) clearTimeout(timer);
		cooldowns.delete(id);
		return;
	}

	for (const timer of cooldowns.values()) clearTimeout(timer);
	cooldowns.clear();
}

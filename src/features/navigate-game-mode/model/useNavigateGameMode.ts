"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@/features/authenticate-user/model/userStore";
import { showToast } from "@/features/show-toast-with-cooldown/model/showToast";
import {
	TOAST_DURATION,
	TOAST_IDS,
} from "@/features/show-toast-with-cooldown/model/toast";

export function useNavigateGameMode() {
	const user = useUser((state) => state.user);
	const router = useRouter();
	return (mode: string, requiresAuth: boolean) => {
		if (requiresAuth && !user) {
			showToast("Please sign in!", {
				toastId: TOAST_IDS.User.SignInError,
				autoClose: TOAST_DURATION,
			});
			return;
		}
		router.push(`/${mode}`);
	};
}

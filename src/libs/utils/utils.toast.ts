import { toast } from "sonner";

export type ToastVariant = "info" | "success" | "warning" | "error";

export interface ToastPayload {
  message: string;
  variant?: ToastVariant;
}

/**
 * Centralized toast dispatcher with variant and config support
 */
export const sendToast = ({ message, variant = "info" }: ToastPayload): void => {
  if (!message || typeof message !== "string") {
    console.warn("Toast message must be a non-empty string");
    return;
  }

  const normalized = message.trim();
  if (!normalized) return;

  switch (variant) {
    case "success":
      toast.success(normalized);
      break;
    case "error":
      toast.error(normalized);
      break;
    case "warning":
      toast.warning(normalized);
      break;
    case "info":
    default:
      toast(normalized);
      break;
  }
};

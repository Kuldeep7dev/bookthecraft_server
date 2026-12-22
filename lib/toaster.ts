import { toast } from "sonner"

export const showError = (msg: string): void => {
    toast.error(msg);
};

export const showWarning = (msg: string): void => {
    toast.warning(msg);
};

export const showSuccess = (msg: string): void => {
    toast.success(msg);
};

export const simpleToast = (msg: string): void => {
    toast(msg);
};
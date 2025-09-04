import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  ToastIcon,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, icon, ...props }: any) {
        const isSnackbar = props.variant?.includes("snackbar")
        
        return (
          <Toast key={id} {...props}>
            <div className={isSnackbar ? "flex items-center gap-4 w-full" : "grid gap-1"}>
              <ToastIcon icon={icon} />
              <div className={isSnackbar ? "flex-1 min-w-0" : "grid gap-1"}>
                {title && <ToastTitle>{title}</ToastTitle>}
                {description && (
                  <ToastDescription>{description}</ToastDescription>
                )}
              </div>
              {action && isSnackbar && (
                <div className="flex-shrink-0">
                  {action}
                </div>
              )}
            </div>
            {action && !isSnackbar && action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}

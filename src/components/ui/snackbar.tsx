import * as React from "react"
import { cn } from "@/lib/utils"
import { Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { ToastAction } from "@/components/ui/toast"

interface SnackbarProps {
  variant?: "light" | "dark"
  message: string
  action?: {
    label: string
    onClick: () => void
  }
  icon?: "copy" | React.ReactNode
  duration?: number
  className?: string
}

const Snackbar = React.forwardRef<HTMLDivElement, SnackbarProps>(
  ({ variant = "dark", message, action, icon, duration = 4000, className }, ref) => {
    const { toast } = useToast()

    const showSnackbar = React.useCallback(() => {
      const snackbarAction = action ? (
        <ToastAction 
          altText={action.label} 
          onClick={action.onClick}
        >
          {action.label}
        </ToastAction>
      ) : undefined

      if (variant === "light") {
        toast({
          variant: "snackbar-light",
          title: message,
          action: snackbarAction,
          icon: icon,
          duration,
        })
      } else {
        toast({
          variant: "snackbar-dark", 
          title: message,
          action: snackbarAction,
          icon: icon,
          duration,
        })
      }
    }, [variant, message, action, icon, duration, toast])

    // Auto-show on mount if this is used as a component
    React.useEffect(() => {
      showSnackbar()
    }, [showSnackbar])

    return null // This component doesn't render anything directly
  }
)

Snackbar.displayName = "Snackbar"

// Hook for programmatic usage
export const useSnackbar = () => {
  const { toast } = useToast()

  const showSnackbar = React.useCallback(
    ({
      variant = "dark",
      message,
      action,
      icon,
      duration = 4000,
    }: SnackbarProps) => {
      const snackbarAction = action ? (
        <ToastAction 
          altText={action.label} 
          onClick={action.onClick}
        >
          {action.label}
        </ToastAction>
      ) : undefined

      if (variant === "light") {
        return toast({
          variant: "snackbar-light",
          title: message,
          action: snackbarAction,
          icon: icon,
          duration,
        })
      } else {
        return toast({
          variant: "snackbar-dark",
          title: message,
          action: snackbarAction,
          icon: icon,
          duration,
        })
      }
    },
    [toast]
  )

  return { showSnackbar }
}

// Convenience functions matching the Figma examples
export const snackbarExamples = {
  subscribed: (variant: "light" | "dark" = "dark") => ({
    variant,
    message: "You subscribed to replies!",
    action: {
      label: "Undo",
      onClick: () => console.log("Undo subscription"),
    },
  }),

  issueCreated: (variant: "light" | "dark" = "dark") => ({
    variant,
    message: "Issue CRL-T-16862 created", 
    icon: "copy" as const,
  }),

  scheduledMessage: (variant: "light" | "dark" = "dark") => ({
    variant,
    message: "Your message will be send tomorrow at 15:00 GMT+9",
    action: {
      label: "See all",
      onClick: () => console.log("See all messages"),
    },
  }),

  jobsCompleted: (variant: "light" | "dark" = "dark") => ({
    variant,
    message: "Space Cloud / TRF / NLC/ Request and Build Hosting Gateway Docker image jobs just run",
    action: {
      label: "See all jobs", 
      onClick: () => console.log("See all jobs"),
    },
  }),
}

export { Snackbar }
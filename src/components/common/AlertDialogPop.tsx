import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import CommonButton from "./CommonButton";

interface AlertDialogPopProps {
  title: string;
  description: string;
  cancelText?: string;
  actionText: string;
  onConfirm: () => void;
  onClose: () => void;
  open: boolean;
  isLoading?:boolean;
}

const AlertDialogPop: React.FC<AlertDialogPopProps> = ({
  open,
  onClose,
  title,
  description,
  cancelText = "Cancel",
  actionText,
  onConfirm,
  isLoading
}) => {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>{cancelText}</AlertDialogCancel>
          <CommonButton 
            onClick={onConfirm}
            actionText={actionText}
            isLoading={isLoading}
            cardStyles="w-fit"
          />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default AlertDialogPop;

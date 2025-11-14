import React, { MouseEventHandler } from "react";
import { Button } from "@/components/ui/button";
import CardWrapper from "./CardWrapper";

// Defining types for the props
interface CommonButtonProps {
  className?: string; 
  onClick?: MouseEventHandler<HTMLButtonElement>; 
  isLoading?: boolean; 
  actionText: string; 
  disabled?: boolean;
  type?: "button" | "submit" | "reset"; 
  cardStyles?:string;
}

const CommonButton: React.FC<CommonButtonProps> = ({
  className = "",
  onClick,
  isLoading = false,
  actionText,
  disabled = false,
  type = "button",
  cardStyles,
}) => {
  return (
    <CardWrapper className={cardStyles}>
    <Button
      className={`w-full text-foreground hover:scale-110 transition-all duration-200 ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading} 
      type={type}
    >
      {isLoading ? (
        <div className="btn-loader" /> // Custom loader (replace with your actual loader)
      ) : (
        actionText
      )}
    </Button>
    </CardWrapper>
  );
};

export default CommonButton;

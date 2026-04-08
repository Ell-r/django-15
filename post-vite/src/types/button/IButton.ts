export interface IButton {
    className?: string;
    children?: React.ReactNode;
    type?: "button" | "submit" | "reset";
    isDisabled?: boolean;
    onClick?: () => void;
}
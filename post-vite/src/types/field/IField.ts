export interface IField{
    name?: string;
    className?: string;
    children?: React.ReactNode;
    label?: string;
    id?: string;
    disabled?: boolean;
    type?: 'text' | 'password' | 'email' | 'number';
    value?: string;
    error?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void | undefined;
    placeholder?: string;
    fieldStyle?: string;
}
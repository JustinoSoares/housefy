

interface ButtonProps {
    label: string;
    onClick?: () => void;
    variant?: "primary" | "secondary";
    className?: string;
}

export default function Btn({ label, onClick, variant, className }: ButtonProps) {
    return (
        <button className={`py-3 px-8 rounded-full cursor-pointer transition-all duration-300 ease-in-out ${className} ${variant === "primary" ? "bg-primary text-background hover:bg-primary-100" : "bg-transparent border border-black text-black hover:text-background"}`}>
            <p className="font-semibold text-sm">{label}</p>
        </button>
    )
}
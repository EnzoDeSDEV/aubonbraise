type ButtonProps = {
  children?: React.ReactNode;
  as: "a" | "button";
  type?: "button" | "submit" | "reset";
  href?: string;
  text?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function Button ({ children, as, type, href, text, className, onClick }: ButtonProps) {
    return (
        as === 'a' ? (
            <a className={className || "p-4 rounded-4xl "} href={href}>
                {text || children}
            </a>
        ) : (
            <button className={className || "p-4 rounded-4xl "} type={type} onClick={onClick}>
                {children}
            </button>
        )
    )
}
import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { EyeIcon, EyeOffIcon, LockIcon, type LucideIcon } from "lucide-react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    label: string;
    icon?: LucideIcon;
    trailing?: ReactNode;
    labelAside?: ReactNode;
}

export const TextField = ({ id, label, icon: Icon, trailing, labelAside, ...props }: TextFieldProps) => (
    <div>
        <div className="flex items-center justify-between mb-1.5">
            <label htmlFor={id} className="block text-sm font-medium text-secondary">
                {label}
            </label>
            {labelAside}
        </div>
        <div className="group relative">
            {Icon && (
                <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-[18px] text-secondary/40 group-focus-within:text-primary pointer-events-none" />
            )}
            <input
                id={id}
                {...props}
                className={`w-full ${Icon ? "pl-11" : "pl-4"} ${trailing ? "pr-12" : "pr-4"} py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-[15px] text-secondary placeholder-zinc-400 focus:outline-hidden focus:border-primary focus:bg-white`}
            />
            {trailing && <div className="absolute right-3 top-1/2 -translate-y-1/2">{trailing}</div>}
        </div>
    </div>
);

interface PasswordFieldProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    isNew?: boolean;
    labelAside?: ReactNode;
}

export const PasswordField = ({ id, value, onChange, isNew = false, labelAside }: PasswordFieldProps) => {
    const [show, setShow] = useState(false);

    return (
        <TextField
            id={id}
            label="Password"
            icon={LockIcon}
            labelAside={labelAside}
            type={show ? "text" : "password"}
            required
            minLength={isNew ? 8 : undefined}
            maxLength={72}
            autoComplete={isNew ? "new-password" : "current-password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={isNew ? "At least 8 characters" : "Your password"}
            trailing={
                <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="p-1.5 rounded-md text-secondary/45 hover:text-secondary cursor-pointer"
                >
                    {show ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
                </button>
            }
        />
    );
};

export const SubmitButton = ({ loading, children }: { loading: boolean; children: ReactNode }) => (
    <button
        type="submit"
        disabled={loading}
        className="w-full mt-1 py-3 rounded-xl bg-primary text-white text-[15px] font-semibold flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition disabled:opacity-60 disabled:active:scale-100 cursor-pointer disabled:cursor-default"
    >
        {loading && <span className="size-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
        {loading ? "Please wait..." : children}
    </button>
);
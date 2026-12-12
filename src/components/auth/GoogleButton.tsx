const GoogleButton = ({ href }: { href: string }) => (
    <a
        href={href}
        className="w-full flex items-center justify-center py-3 rounded-xl border border-zinc-200 bg-white text-[15px] font-medium text-secondary hover:bg-zinc-50 transition-colors"
    >
        Continue with Google
    </a>
);

export default GoogleButton;
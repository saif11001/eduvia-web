import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

interface CategoryFilterProps {
    categories: string[];
    selected: string;
    counts: Record<string, number>;
    onSelect: (category: string) => void;
}

const CategoryFilter = ({ categories, selected, counts, onSelect }: CategoryFilterProps) => {
    const listRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateArrows = useCallback(() => {
        const el = listRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener("resize", updateArrows);
        return () => window.removeEventListener("resize", updateArrows);
    }, [categories, updateArrows]);

    const scroll = (direction: -1 | 1) => {
        listRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
    };

    return (
        <div className="flex items-center gap-1 mb-6">
            <button type="button" className="icon-btn shrink-0" disabled={!canScrollLeft} onClick={() => scroll(-1)} aria-label="Scroll categories left">
                <ChevronLeftIcon className="size-4" />
            </button>

            <div
                ref={listRef}
                onScroll={updateArrows}
                className="flex-1 flex items-center gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {categories.map((cat) => {
                    const isSelected = selected === cat;

                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => onSelect(cat)}
                            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer ${isSelected ? "bg-primary text-white" : "bg-zinc-50 text-secondary/80 hover:bg-secondary/5 hover:text-secondary border border-zinc-200"}`}
                        >
                            <span>{cat}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${isSelected ? "bg-white/20 text-white" : "bg-secondary/15 text-secondary/80"}`}>
                                {counts[cat] ?? 0}
                            </span>
                        </button>
                    );
                })}
            </div>

            <button type="button" className="icon-btn shrink-0" disabled={!canScrollRight} onClick={() => scroll(1)} aria-label="Scroll categories right">
                <ChevronRightIcon className="size-4" />
            </button>
        </div>
    );
};

export default CategoryFilter;
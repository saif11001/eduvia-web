import { useState } from "react";

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(-1);

    const faqs = [
        {
            question: "What courses can I find on the platform?",
            answer:
                "You can find a variety of courses covering web development, programming, design, and other valuable skills. Each course includes structured lessons designed to help you learn step by step."
        },
        {
            question: "Who are the courses designed for?",
            answer:
                "Our courses are designed for learners at different skill levels, including beginners, intermediate learners, and advanced students. Each course clearly shows its difficulty level so you can choose what fits your experience."
        },
        {
            question: "Do I need previous experience to start a course?",
            answer:
                "Not necessarily. Many courses are designed for beginners and start with the fundamentals. You can check the course level and description before enrolling to make sure it matches your current knowledge."
        },
        {
            question: "Can I track my progress through a course?",
            answer:
                "Yes. Your course progress can be tracked as you complete lectures. You can see your progress percentage and the number of completed lectures to easily continue where you left off."
        },
        {
            question: "Can I learn at my own pace?",
            answer:
                "Yes. You can access your enrolled courses and complete the lectures at your own pace. There is no need to finish the course in a specific amount of time."
        }
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <>
            <div className="bg-[#FAFAFA] flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-3xl">

                    <div className="text-center mb-12">
                        <p className="text-sm font-medium tracking-wider text-slate-900 mb-2">
                            FAQ'S
                        </p>

                        <h2 className="text-3xl font-medium text-zinc-800">
                            Everything you need to know
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index}>

                                <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">

                                    <button
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full flex items-center justify-between p-4 text-left hover:bg-zinc-50 transition-colors"
                                    >
                                        <span className="text-sm text-zinc-800 pr-4">
                                            {faq.question}
                                        </span>

                                        <span className="shrink-0">
                                            {openIndex === index ? (
                                                <div className="size-7 rounded-full bg-black/4 flex items-center justify-center cursor-pointer">

                                                    <svg
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="m8.348 8.348 6.874 6.874m.001-6.874-6.875 6.874"
                                                            stroke="#000"
                                                            strokeOpacity=".4"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>

                                                </div>
                                            ) : (
                                                <div className="size-7 rounded-full bg-black/4 flex items-center justify-center cursor-pointer">

                                                    <svg
                                                        width="17"
                                                        height="17"
                                                        viewBox="0 0 17 17"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M3.472 8.332h9.722M8.333 3.473v9.722"
                                                            stroke="#000"
                                                            strokeOpacity=".4"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>

                                                </div>
                                            )}
                                        </span>
                                    </button>

                                </div>

                                <div
                                    className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index
                                        ? "max-h-40 opacity-100"
                                        : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="px-5 py-4">
                                        <p className="text-sm font-light text-zinc-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
};

export default FaqSection;
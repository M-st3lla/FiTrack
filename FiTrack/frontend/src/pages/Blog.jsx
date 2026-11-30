const articles = [
    {
        category: "Training habits",
        title: "Build a routine you can return to",
        summary: "The CDC notes that some physical activity is better than none, and weekly activity can be split into smaller chunks.",
        body: "Start with activity that fits your current schedule, then build a routine you can return to. A flexible plan can make it easier to spread activity across the week instead of trying to do it all at once.",
        references: [
            {
                label: "CDC — Steps for Getting Started With Physical Activity",
                href: "https://www.cdc.gov/healthy-weight-growth/physical-activity/getting-started.html",
            },
            {
                label: "CDC — Benefits of Physical Activity",
                href: "https://www.cdc.gov/physical-activity-basics/benefits/index.html",
            },
            {
                label: "CDC — Places to Be Physically Active",
                href: "https://www.cdc.gov/physical-activity-basics/places/index.html",
            },
        ],
    },
    {
        category: "Planning",
        title: "Make your weekly plan flexible",
        summary: "For adults, CDC guidance recommends 150 minutes of moderate-intensity activity each week, or an equivalent amount of vigorous activity.",
        body: "The weekly target can be spread across the week or broken into smaller chunks. Adults are also advised to include muscle-strengthening activity on at least two days each week.",
        references: [
            {
                label: "CDC — Adult Activity: An Overview",
                href: "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
            },
            {
                label: "U.S. Physical Activity Guidelines",
                href: "https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines",
            },
            {
                label: "WHO — Guidelines on Physical Activity and Sedentary Behaviour",
                href: "https://www.who.int/publications/i/item/9789240015128",
            },
            {
                label: "CDC — Physical Activity Guidelines",
                href: "https://www.cdc.gov/physical-activity-basics/guidelines/index.html",
            },
        ],
    },
    {
        category: "Nutrition",
        title: "Keep everyday meals balanced",
        summary: "The NHS Eatwell Guide recommends variety across five food groups and says balance can be considered over a day or week, not necessarily at every meal.",
        body: "The guide includes fruit and vegetables, starchy foods, protein foods, dairy or alternatives, and oils and spreads. It is general guidance; individual dietary needs can differ.",
        references: [
            {
                label: "NHS — The Eatwell Guide",
                href: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/",
            },
            {
                label: "WHO — Healthy Diet",
                href: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
            },
            {
                label: "Harvard — Healthy Eating Plate",
                href: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/",
            },
            {
                label: "NHS — 5 A Day: What Counts?",
                href: "https://www.nhs.uk/live-well/eat-well/5-a-day/5-a-day-what-counts/",
            },
        ],
    },
];

export default function Blog() {
    return (
        <main className="pb-12">
            <section className="relative mb-12 overflow-hidden bg-[#271C5E] px-6 py-12 text-white sm:px-10 sm:py-16 lg:mb-16 lg:px-14">
                <div className="relative z-10 max-w-4xl">
                    <p className="eyebrow text-[#f86d29]">FiTrack / The journal</p>
                    <h1 id="blog-title" className="mt-5 text-5xl font-black leading-[.92] tracking-[-.07em] sm:text-6xl lg:text-7xl">
                        MOVE WELL.
                        <br />
                        <span className="text-[#f86d29]">LIVE STRONG.</span>
                    </h1>
                    <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <p className="max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                            Clear, practical reads on training and everyday nutrition—grounded in trusted guidance, made for real life.
                        </p>
                        <a
                            href="#articles"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-black uppercase tracking-wider text-white transition hover:text-[#f86d29]"
                        >
                            Read the latest <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </div>
                <span aria-hidden="true" className="absolute -bottom-16 -right-4 text-[12rem] font-black leading-none tracking-[-.1em] text-white/[.04] sm:text-[17rem]">
                    FT
                </span>
            </section>

            <section id="articles" aria-label="Latest articles" className="mx-auto max-w-5xl">
                {articles.map(({ category, title, summary, body, references }, index) => (
                    <article
                        key={title}
                        className="grid gap-5 border-b border-[#271C5E]/15 py-8 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-10 md:py-12"
                    >
                        <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
                            <span className="text-4xl font-black tracking-[-.08em] text-[#f86d29] sm:text-5xl">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <p className="eyebrow text-[#271C5E]/55">{category}</p>
                        </div>
                        <div>
                            <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-[-.05em] text-[#271C5E] sm:text-4xl">
                                {title}
                            </h2>
                            <p className="mt-4 max-w-3xl text-lg font-bold leading-7 text-[#271C5E]/80">
                                {summary}
                            </p>
                            <p className="mt-3 max-w-3xl text-base leading-7 text-[#271C5E]/65">
                                {body}
                            </p>
                            <details className="group mt-6 border-t border-[#271C5E]/10 pt-4">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black text-[#271C5E]/65 transition hover:text-[#f86d29]">
                                    <span>References & further reading ({references.length})</span>
                                    <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
                                </summary>
                                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                                    {references.map(({ label, href }) => (
                                        <li key={href}>
                                            <a
                                                href={href}
                                                title={href}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-sm font-bold leading-6 text-[#271C5E]/65 underline decoration-[#f86d29]/50 underline-offset-4 transition hover:text-[#f86d29]"
                                            >
                                                {label} ↗
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}

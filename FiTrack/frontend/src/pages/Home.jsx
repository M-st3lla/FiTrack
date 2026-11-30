import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import GoalForm from "../components/GoalForm";

const pathways = [
    ["/workouts", "01", "Train", "Find your next session"],
    ["/nutrition", "02", "Fuel", "Eat for the work"],
    ["/schedule", "03", "Show up", "Make time for you"],
    ["/dashboard", "04", "Progress", "See every small win"],
];

const lerp = (a, b, t) => a + (b - a) * t;

function useCursorHero() {
    const heroRef = useRef(null);
    const photoRef = useRef(null);
    const titleRef = useRef(null);
    const markRef = useRef(null);
    const lightRef = useRef(null);

    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return undefined;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) return undefined;

        const target = { x: 0.5, y: 0.5 };
        const current = { x: 0.5, y: 0.5 };
        let lastMove = 0;
        let raf = 0;

        const onMove = (e) => {
            const r = hero.getBoundingClientRect();
            target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
            target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
            lastMove = performance.now();
        };

        const tick = (t) => {
            // idle sway when the pointer has not moved for a while
            if (t - lastMove > 2500) {
                target.x = 0.5 + Math.sin(t / 1800) * 0.3;
                target.y = 0.5 + Math.cos(t / 2600) * 0.08;
            }

            current.x = lerp(current.x, target.x, 0.07);
            current.y = lerp(current.y, target.y, 0.07);
            const cx = current.x - 0.5; // -0.5 .. 0.5
            const cy = current.y - 0.5;

            if (photoRef.current) {
                photoRef.current.style.transform =
                    `translate3d(${-cx * 70}px, ${-cy * 36}px, 0) scale(1.1)`;
            }
            if (titleRef.current) {
                titleRef.current.style.transform =
                    `translate(-50%, -58%) translate3d(${cx * 60}px, ${cy * 16}px, 0)`;
            }
            if (markRef.current) {
                markRef.current.style.transform =
                    `rotate(3deg) translate3d(${cx * -26}px, ${cy * -12}px, 0)`;
            }
            if (lightRef.current) {
                lightRef.current.style.background =
                    `radial-gradient(520px circle at ${current.x * 100}% ${current.y * 100}%, rgba(248,109,41,.30), transparent 62%)`;
            }
            raf = requestAnimationFrame(tick);
        };

        hero.addEventListener("pointermove", onMove);
        raf = requestAnimationFrame(tick);
        return () => {
            hero.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return { heroRef, photoRef, titleRef, markRef, lightRef };
}

export default function Home() {
    const { heroRef, photoRef, titleRef, markRef, lightRef } = useCursorHero();

    return (
        <main className="home-page">
            <section className="home-hero" ref={heroRef}>
                <div className="home-hero-photo" ref={photoRef} aria-hidden="true" />
                <div className="home-hero-light" ref={lightRef} aria-hidden="true" />
                <div className="home-hero-copy">
                    <p className="eyebrow text-white/75">A better routine starts here</p>
                </div>
                <h1 className="home-title" ref={titleRef} aria-label="FITRACK"><span>FI</span><b>TRACK</b></h1>
                <p className="home-hero-description">
                    Workouts, food and plans that fit your life. No noise. Just a clear next step.
                </p>
                <div className="home-hero-mark" ref={markRef} aria-hidden="true">
                    <span>YOUR PACE</span>
                    <b>EVERY<br />DAY</b>
                    <small>TRAINING / NUTRITION / PROGRESS</small>
                </div>
                <div className="home-hero-bottom">
                    <div className="home-hero-index"><span>01</span> / EVERY DAY COUNTS</div>
                    <div className="home-hero-actions">
                        <Link to="/workouts" className="button-orange">Find your workout <span aria-hidden="true">↗</span></Link>
                        <Link to="/dashboard" className="button-outline-light">My progress</Link>
                    </div>
                </div>
            </section>

            <div className="home-ticker" aria-label="Train, fuel, repeat">
                <span>TRAIN</span><i className="pattern-mark home-ticker-mark" aria-hidden="true" /><span>FUEL</span><i className="pattern-mark home-ticker-mark" aria-hidden="true" /><span>REPEAT</span><i className="pattern-mark home-ticker-mark" aria-hidden="true" /><span>SHOW UP</span><i className="pattern-mark home-ticker-mark" aria-hidden="true" /><span>TRAIN</span>
            </div>

            <section className="pathway-section">
                <div className="pathway-heading">
                    <p className="eyebrow">The FiTrack method</p>
                    <h2>GOOD DAYS<br /><span>ADD UP.</span></h2>
                </div>
                <div className="pathway-list">
                    {pathways.map(([to, number, title, text]) => (
                        <Link key={to} to={to} className="pathway-row">
                            <span className="pathway-number">{number}</span>
                            <span className="pathway-name">{title}</span>
                            <span className="pathway-detail">{text}</span>
                            <span className="pathway-arrow" aria-hidden="true">↗</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section id="start" className="home-plan">
                <div className="home-plan-copy">
                    <p className="eyebrow text-white/65">Start where you are</p>
                    <h2>MAKE A PLAN.<br /><span>MAKE IT YOURS.</span></h2>
                    <p>Set a goal that feels right for you. FiTrack will turn it into a weekly path you can actually follow.</p>
                    <div className="plan-note"><span className="pattern-mark" aria-hidden="true" /> Small steps. Real momentum.</div>
                </div>
                <div className="home-plan-form"><GoalForm /></div>
            </section>
        </main>
    );
}
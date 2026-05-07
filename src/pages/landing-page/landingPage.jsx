// local
import styles from "./landingPage.module.css";
import NavBar from "../../components/landing/nav-bar/navBar";
import LandingFooter from "../../components/landing/landing-Footer/landingFooter";
import ContactUs from "../../components/landing/contact-us/contactUs";
import MainButton from "../../components/ui/button/MainButton";

// react router
import { useNavigate } from "react-router";

// react
import { useState, useEffect } from "react";

// react icons
import {
    FiBarChart2,
    FiCpu,
    FiTrendingUp,
    FiLayout,
    FiCheck,
    FiChevronDown,
    FiChevronUp
} from "react-icons/fi";

const featuresData = [
    {
        title: "Real-time Analytics",
        description: "Track performance instantly with our live dashboard. Make data-driven decisions on the fly.",
        icon: <FiBarChart2 size={24} />
    },
    {
        title: "AI Insights",
        description: "Leverage machine learning to identify the best times to post and predict content performance.",
        icon: <FiCpu size={24} />
    },
    {
        title: "Audience Growth",
        description: "Understand your followers deeply with advanced demographic breakdowns and targeting.",
        icon: <FiTrendingUp size={24} />
    },
    {
        title: "Content Strategy",
        description: "Plan, schedule, and optimize your social calendar all from a single, intuitive interface.",
        icon: <FiLayout size={24} />
    }
];

const pricingData = [
    {
        tier: "Starter",
        description: "Perfect for individuals and small teams.",
        price: "$29",
        features: ["Up to 3 Social Profiles", "Basic Analytics Dashboard", "Standard Support"],
        isPopular: false
    },
    {
        tier: "Professional",
        description: "For growing agencies and businesses.",
        price: "$99",
        features: ["Up to 10 Social Profiles", "Advanced Analytics", "Custom Reporting", "Priority 24/7 Support"],
        isPopular: true
    },
    {
        tier: "Enterprise",
        description: "Custom solutions for large organizations.",
        price: "$299",
        features: ["Unlimited Profiles", "Dedicated Account Manager", "API Access & Webhooks", "White-label Solutions"],
        isPopular: false
    }
];

const faqData = [
    {
        question: "Can I cancel my subscription at any time?",
        answer: "Yes, absolutely. You can cancel your subscription at any time from your account settings. You will not be charged for the next billing cycle."
    },
    {
        question: "Do you offer a free trial?",
        answer: "Yes, we offer a 14-day free trial on all our plans. No credit card is required to sign up and start exploring Sociova."
    },
    {
        question: "How accurate are the AI insights?",
        answer: "Our AI models are trained on billions of data points and have an accuracy rate of over 95%. They continuously learn and adapt to changing platform algorithms."
    },
    {
        question: "Is my data secure with Sociova?",
        answer: "Security is our top priority. We use industry-standard encryption protocols and comply with GDPR and CCPA regulations to ensure your data is always safe."
    }
];

function LandingPage() {
    const navigate = useNavigate();

    const [openFaqIndex, setOpenFaqIndex] = useState(null)

    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    useEffect(() => {

        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(styles.inView);
                }
            });
        }, { threshold: 0.1 });

        // Add a slight delay to allow initial DOM rendering before selecting elements
        setTimeout(() => {
            const elements = document.querySelectorAll(`.${styles.animatePop}`);
            elements.forEach((el) => observer.observe(el));
        }, 100);

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div className={styles.LandingPageContainer}>

            <NavBar />

            <main>
                {/* Hero Section */}
                <section id="home" className={styles.heroSection}>
                    <div className={styles.heroContent}>
                        <div className={styles.tagline}>
                            <span className={styles.taglineBadge}>🚀 v1.0.0 is now live!</span>
                        </div>
                        <h1 className="type-h1">Unlock Your Social Media Potential</h1>
                        <p className="type-body-lg">
                            Sociova provides enterprise-grade analytics, AI-driven insights, and deep audience segmentation tools to take your digital presence to the next level.
                        </p>
                        <div className={styles.heroActions}>
                            <MainButton content="Get Started" action="primary" clickEvent={() => navigate("/login")} />
                            <MainButton content="View Pricing" action="outline" clickEvent={() => {
                                document.getElementById("pricing")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }} />
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.placeholderVisual}>
                            <img className={styles.heroImg} src="/landing/home.png" alt="hero visual of the dashboard" />
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className={styles.featuresSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className="type-h2">Powerful Features for Modern Brands</h2>
                        <p className="type-body-md">Everything you need to manage, engage, and grow your social media presence effectively.</p>
                    </div>
                    <div className={styles.featuresGrid}>
                        {featuresData.map((feature, idx) => (
                            <div key={idx} className={`${styles.featureCard} ${styles.animatePop} ${styles[`delay${(idx % 4) + 1}`]}`}>
                                <div className={styles.featureIconWrapper}>
                                    {feature.icon}
                                </div>
                                <h3 className="type-h4">{feature.title}</h3>
                                <p className="type-body-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className={styles.pricingSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className="type-h2">Transparent Pricing for Everyone</h2>
                        <p className="type-body-md">Choose the perfect plan for your business needs. No hidden fees.</p>
                    </div>
                    <div className={styles.pricingGrid}>
                        {pricingData.map((plan, idx) => (
                            <div key={idx} className={`${styles.pricingCard} ${plan.isPopular ? styles.popularCard : ''} ${styles.animatePop} ${styles[`delay${(idx % 3) + 1}`]}`}>
                                {plan.isPopular && <div className={styles.popularBadge}>Most Popular</div>}
                                <div className={styles.planHeader}>
                                    <h3 className="type-h4">{plan.tier}</h3>
                                    <p className="type-body-sm">{plan.description}</p>
                                </div>
                                <div className={styles.planPrice}>
                                    <span className={styles.priceAmount}>{plan.price}</span>
                                    <span className={styles.pricePeriod}>/mo</span>
                                </div>
                                <ul className={styles.planFeaturesList}>
                                    {plan.features.map((feature, fIdx) => (
                                        <li key={fIdx}>
                                            <FiCheck className={styles.checkIcon} />
                                            <span className="type-body-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className={styles.planAction}>
                                    <MainButton content="Choose Plan" action={plan.isPopular ? "primary" : "outline"} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className={styles.aboutSection}>
                    <div className={styles.aboutGrid}>
                        <div className={`${styles.aboutVisual} ${styles.animatePop} ${styles.delay1}`}>
                            <div className={styles.placeholderVisualTeam}>
                                <img src="/landing/about.png" alt="about visual of the team" />
                            </div>
                        </div>
                        <div className={`${styles.aboutContent} ${styles.animatePop} ${styles.delay2}`}>
                            <h2 className="type-h2">About Us</h2>
                            <h3 className="type-h3">Empowering Brands Through Data</h3>
                            <p className="type-body-md">
                                Sociova was born out of a simple idea: social media management shouldn't be guesswork. We've built a team of data scientists, marketers, and engineers who are passionate about giving you the tools to make smart, data-driven decisions to fuel your growth.
                            </p>
                            <p className="type-body-md">
                                With a relentless focus on actionable insights and user experience, we partner with our customers to turn social data into a competitive advantage and measurable results.
                            </p>
                            <div className={styles.aboutActions}>
                                <MainButton content="Learn More" action="primary" clickEvent={() => navigate("/login")} />
                                <MainButton content="Contact Us" action="outline" clickEvent={() => {
                                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "center" })
                                }} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section id="faq" className={styles.faqSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className="type-h2">Frequently Asked Questions</h2>
                        <p className="type-body-md">Find answers to the most common questions about Sociova.</p>
                    </div>
                    <div className={styles.faqContainer}>
                        {faqData.map((faq, idx) => (
                            <div key={idx} className={`${styles.faqItem} ${openFaqIndex === idx ? styles.faqOpen : ''}`}>
                                <MainButton
                                    content={
                                        <>
                                            <span className="type-h4">{faq.question}</span>
                                            {openFaqIndex === idx ? <FiChevronUp /> : <FiChevronDown />}
                                        </>
                                    }
                                    clickEvent={() => toggleFaq(idx)}
                                />

                                <div className={styles.faqAnswer}>
                                    <p className="type-body-md">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <ContactUs />
            </main>

            <LandingFooter />
        </div>
    );
}

export default LandingPage;
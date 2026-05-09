// local
import styles from "./loginPage.module.css";
import checkUser from "../../services/checkUser";
import MainButton from "../../components/ui/button/MainButton";
import MainInput from "../../components/ui/input/MainInput";
import useUserDetails from "../../hooks/useUserDetails";

// react router
import { useNavigate } from "react-router";

// react hook form
import { useForm } from "react-hook-form";

// icons
import { FaUserCircle } from "react-icons/fa";
import { ImQuotesLeft } from "react-icons/im";

// toastify
import { toast } from "react-toastify";
import { useEffect } from "react";

function LoginPage() {
    const navigate = useNavigate();

    const { userDetails, setUserDetails } = useUserDetails()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        const loadingToast = toast.loading("Logging in...");

        // Authenticate user
        const user = await checkUser(data.email, data.password);

        if (user) {
            setTimeout(() => {
                toast.update(loadingToast, { render: "Login successful!", type: "success", isLoading: false, autoClose: 1200 });

                // remove password from user
                delete user.password;
                setUserDetails(user);

                // check remember me
                if (data.remember) {
                    localStorage.setItem("userDetails", JSON.stringify(user));
                } else {
                    localStorage.removeItem("userDetails");
                }
                navigate("/dashboard");
            }, 1200);
        } else {
            toast.update(loadingToast, { render: "Invalid credentials!", type: "error", isLoading: false, autoClose: 1200 });
        }
    };

    // check id user is already login then redirect to dashboard
    useEffect(() => {
        if (userDetails) {
            navigate("/dashboard");
        }
    }, [navigate, userDetails]);

    return (
        <div className={styles.container}>
            {/* Left Side - Login Form */}
            <div className={styles.formSection}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.logo}>
                        <img src="/favIcon.png" alt="Sociova" className={styles.logoImg} />
                        <span className={styles.logoText}>Sociova</span>
                    </div>
                </header>

                <div className={styles.formContentWrapper}>
                    <div className={styles.formCardWrapper}>
                        {/* Form Container */}
                        <main className={styles.formContainer}>
                            <h1 className={styles.title}>Welcome back</h1>
                            <p className={styles.subtitle}>Log in to your Sociova account to continue.</p>

                            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Email Address</label>
                                    <MainInput
                                        type="email"
                                        placeholder="you@example.com"
                                        register={register("email", {
                                            required: "Email is required",
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Invalid email address format"
                                            }
                                        })}
                                    />
                                    {errors.email && <span className={styles.errorText}>{errors.email.message}</span>}
                                </div>

                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Password</label>
                                    <MainInput
                                        type="password"
                                        placeholder="••••••••"
                                        register={register("password", {
                                            required: "Password is required",
                                            minLength: {
                                                value: 6,
                                                message: "Password must be at least 6 characters"
                                            }
                                        })}
                                    />
                                    {errors.password && <span className={styles.errorText}>{errors.password.message}</span>}
                                </div>

                                <div className={styles.checkboxGroup}>
                                    <input
                                        type="checkbox"
                                        id="remember"
                                        className={styles.checkbox}
                                        {...register("remember")}
                                    />
                                    <label htmlFor="remember" className={styles.checkboxLabel}>Remember me</label>
                                </div>

                                <MainButton type="submit" content="Log In" action="primary" />
                            </form>
                        </main>

                        {/* Right Side - Testimonial / Visual */}
                        <div className={styles.visualSection}>
                            <div className={styles.visualContent}>
                                <ImQuotesLeft className={styles.quoteIcon} />
                                <h2 className={styles.visualTitle}>Unlock Your Social Media Potential</h2>
                                <p className={styles.visualText}>
                                    Sociova's high-intelligence data synthesis distills complex social metrics into actionable insights, providing a premium command center for your digital presence.
                                </p>

                                <div className={styles.testimonialProfile}>
                                    <div className={styles.avatar}>
                                        <FaUserCircle size={40} />
                                    </div>
                                    <div className={styles.profileInfo}>
                                        <div className={styles.profileName}>Mohamed</div>
                                        <div className={styles.profileRole}>Director of Digital Strategy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className={styles.footer}>
                    <div className={styles.footerLogo}>Sociova</div>
                    <div className={styles.footerLinks}>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Security</a>
                        <a href="#">Status</a>
                    </div>
                    <div className={styles.copyright}>
                        © 2024 Sociova Inc. All rights reserved.
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default LoginPage;
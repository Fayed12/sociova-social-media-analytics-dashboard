// local
import MainInput from "../../ui/input/MainInput"
import MainButton from "../../ui/button/MainButton";
import styles from "./contactUs.module.css";

// react hook form
import { useForm } from "react-hook-form";

// toastify
import { toast } from "react-toastify";

// emailjs
import emailjs from "@emailjs/browser";

const ContactUs = () => {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        const toastId = toast.loading("Sending message...");
        try {

            const result = await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                data,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            toast.update(toastId, {
                render: "Message sent successfully",
                type: "success",
                isLoading: false,
                autoClose: 3000,
            });

            // set value to null
            setValue("firstName", "");
            setValue("lastName", "");
            setValue("email", "");
            setValue("phone", "");
            setValue("message", "");

            return result;
        } catch (error) {
            console.error("Email Error:", error);
            toast.update(toastId, {
                render: "Failed to send message",
                type: "error",
                isLoading: false,
                autoClose: 3000,
            });
        }
    }

    return (
        <section id="contact" className={styles.contactSection}>
            <div className={styles.contactHeader}>
                <h2 className="type-h2">Get in Touch</h2>
                <p className="type-body-md">Have questions? We'd love to hear from you. Drop us a message.</p>
            </div>
            
            <div className={styles.formContainer}>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <div className={styles.inputGrid}>
                        <div className={styles.inputGroup}>
                            <label>First Name</label>
                            <MainInput title={"first name"} name="firstName" type="text" placeholder="John" register={register("firstName", { required: "First name is required" })} />
                            {errors.firstName && (
                                <p className={styles.error}>{errors.firstName.message}</p>
                            )}
                        </div>
                        
                        <div className={styles.inputGroup}>
                            <label>Last Name</label>
                            <MainInput title={"last name"} name="lastName" type="text" placeholder="Doe" register={register("lastName", { required: "Last name is required" })} />
                            {errors.lastName && (
                                <p className={styles.error}>{errors.lastName.message}</p>
                            )}
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Email Address</label>
                            <MainInput title={"email"} name="email" type="email" placeholder="john@example.com" register={register("email", { required: "Email is required" })} />
                            {errors.email && (
                                <p className={styles.error}>{errors.email.message}</p>
                            )}
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Phone Number</label>
                            <MainInput title={"phone"} name="phone" type="tel" placeholder="+1 (555) 000-0000" register={register("phone")} />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Your Message</label>
                        <textarea
                            placeholder="How can we help you?"
                            className={styles.textarea}
                            {...register("message", { required: "Message is required" })}
                            title="message"
                            aria-label="user message"
                        />
                        {errors.message && (
                            <p className={styles.error}>{errors.message.message}</p>
                        )}
                    </div>

                    <div className={styles.buttonContainer}>
                        <MainButton type="submit" content="Send Message" title="send message" action="primary" />
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ContactUs;

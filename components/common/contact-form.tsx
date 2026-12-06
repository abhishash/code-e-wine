
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowUpRight } from "lucide-react";
import { useCreateContactInfoMutation } from "@/lib/redux/features/contactApi";
import { toast } from "../ui/toast";

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

const ContactForm = () => {
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const [createContactInfo, { isLoading }] = useCreateContactInfoMutation();

    const onSubmit = async (data: ContactFormData) => {
        try {
            setLoading(true);
            const response = await createContactInfo(data).unwrap();

            if (response?.success) {
                toast.add({ type: "success", title: response?.message });
            }

            reset();

        } catch (error) {
            toast.add({
                type: "error", title: error instanceof Error
                    ? error.message
                    : "Something went wrong"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="contact-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
        >
            <div className="form-row">
                <label>
                    Name
                    <input
                        type="text"
                        placeholder="Your name"
                        {...register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 2,
                                message: "Name must be at least 2 characters",
                            },
                        })}
                    />
                    {errors.name && (
                        <span className="italic text-red-500">
                            {errors.name.message}
                        </span>
                    )}
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        placeholder="Your email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Please enter a valid email",
                            },
                        })}
                    />
                    {errors.email && (
                        <span className="italic text-red-500">
                            {errors.email.message}
                        </span>
                    )}
                </label>
            </div>

            <div className="form-row">
                <label>
                    Phone
                    <input
                        type="tel"
                        placeholder="Your phone"
                        {...register("phone", {
                            required: "Phone number is required",
                            pattern: {
                                value: /^[0-9+\-\s()]{7,20}$/,
                                message: "Please enter a valid phone number",
                            },
                        })}
                    />
                    {errors.phone && (
                        <span className="italic text-red-500">
                            {errors.phone.message}
                        </span>
                    )}
                </label>

                <label>
                    Subject
                    <input
                        type="text"
                        placeholder="Project or inquiry"
                        {...register("subject", {
                            required: "Subject is required",
                        })}
                    />
                    {errors.subject && (
                        <span className="italic text-red-500">
                            {errors.subject.message}
                        </span>
                    )}
                </label>
            </div>

            <label>
                Message
                <textarea
                    rows={5}
                    placeholder="Tell us about your goals, timeline, and what you need help with."
                    {...register("message", {
                        required: "Message is required",
                        minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters",
                        },
                    })}
                />
                {errors.message && (
                    <span className="italic text-red-500">
                        {errors.message.message}
                    </span>
                )}
            </label>

            <button
                type="submit"
                className="button button-dark"
                disabled={loading}
            >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <ArrowUpRight />}
            </button>
        </form>
    );
};

export default ContactForm;

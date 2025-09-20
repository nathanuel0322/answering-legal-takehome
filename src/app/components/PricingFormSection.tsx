import React, { useState } from "react";
import Button from "./Button";

interface FormData {
    firstName: string;
    lastName: string;
    companyName: string;
    email: string;
    phone: string;
}

interface FormErrors {
    firstName?: string;
    lastName?: string;
    companyName?: string;
    email?: string;
    phone?: string;
}

const fields = [
    { name: "firstName", label: "First Name*", type: "text", placeholder: "First Name*" },
    { name: "lastName", label: "Last Name*", type: "text", placeholder: "Last Name*" },
    { name: "companyName", label: "Company Name*", type: "text", placeholder: "Company Name*" },
    { name: "email", label: "Email*", type: "email", placeholder: "Email*" },
    { name: "phone", label: "Cell Phone*", type: "tel", placeholder: "Cell Phone*" },
];

function validate(data: FormData): FormErrors {
    const errs: FormErrors = {};
    if (!data.firstName) errs.firstName = "First Name is required";
    if (!data.lastName) errs.lastName = "Last Name is required";
    if (!data.companyName) errs.companyName = "Company Name is required";
    if (!data.email) errs.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) errs.email = "Invalid email";
    if (!data.phone) errs.phone = "Phone is required";
    else if (!/^\+?[\d\s\-()]{10,15}$/.test(data.phone.replace(/\s+/g, ""))) {
        errs.phone = "Invalid phone number";
    }
    return errs;
}

const PricingFormSection = () => {
    const [form, setForm] = useState<FormData>({ firstName: "", lastName: "", companyName: "", email: "", phone: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: undefined });
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const validation = validate(form);
        if (Object.keys(validation).length > 0) {
            setErrors(validation);
            return;
        }
        setSubmitted(true);
    }

    return (
        <div className="bg-primary mt-[7.5vh] w-full flex items-center flex-col px-4 py-16 gap-16 md:flex-row md:px-20 lg:px-40 md:py-16">
            <div className="w-full flex flex-col gap-4 md:w-1/2">
                <p className="text-h2 md:text-5xl md:font-bold">
                    24/7 coverage at a fraction of the cost of in-house receptionists.
                </p>
                <p className="text-subtitle1">
                    Don’t believe us? Fill out the form on the right, and we’ll take you to our pricing page, where you
                    can find out just how little 24/7 legal intake will cost you.
                </p>
            </div>
            {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12">
                    <div className="bg-green-100 text-green-800 px-6 py-4 rounded shadow text-center">
                        Thank you! Your message has been submitted.
                        <br />
                        We’ll show you all of our pricing information next.
                    </div>
                </div>
            ) : (
                <form
                    className="bg-white form-shadow px-8 pt-6 pb-8 mb-4 text-primary rounded-[20px] flex flex-col w-full md:w-1/2"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <h1 className="text-subtitle1 mb-6">
                        Tell us about yourself. We’ll show you all of our pricing information on the next page.
                    </h1>
                    {fields.map(({ name, label, type, placeholder }) => (
                        <div className="mb-4" key={name}>
                            <label className="text-subtitle2 mb-2" htmlFor={name}>
                                {label}
                            </label>
                            <input
                                className={`border rounded-lg bg-custombg w-full py-2 px-5 leading-tight focus:outline-none focus:shadow-outline ${
                                    errors[name as keyof FormErrors] ? "border-red-500" : ""
                                }`}
                                id={name}
                                name={name}
                                type={type}
                                value={form[name as keyof FormData]}
                                onChange={handleChange}
                                placeholder={placeholder}
                                required
                            />
                            {errors[name as keyof FormErrors] && (
                                <p className="text-red-500 text-xs mt-1">{errors[name as keyof FormErrors]}</p>
                            )}
                        </div>
                    ))}
                    <Button type="submit" className="self-center px-6 !py-2 tracking-wide whitespace-nowrap">
                        See plans & pricing
                    </Button>
                </form>
            )}
        </div>
    );
};

export default PricingFormSection;

import { useState } from "react";
import "../../assets/css/FeedBack.css";

const FeedBack = () => {
    const [formValues, setFormValues] = useState({ name: "", email: "", message: "", rating: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormValues({ name: "", email: "", message: "", rating: "" });
    };

    return ( 
        <div className="feedback">
            <div className="feedback__header">
                <h1 className="feedback__title">We Value Your Feedback</h1>
                <p className="feedback__subtitle">Tell us how we can improve your pet care experience</p>
            </div>

            <form className="feedback__form" onSubmit={handleSubmit}>
                <div className="feedback__row">
                    <div className="feedback__field">
                        <label htmlFor="name">Your Name</label>
                        <input id="name" name="name" type="text" placeholder="John Doe" value={formValues.name} onChange={handleChange} required />
                    </div>
                    <div className="feedback__field">
                        <label htmlFor="email">Email</label>
                        <input id="email" name="email" type="email" placeholder="you@example.com" value={formValues.email} onChange={handleChange} required />
                    </div>
                </div>

                <div className="feedback__row">
                    <div className="feedback__field">
                        <label htmlFor="rating">Rating</label>
                        <select id="rating" name="rating" value={formValues.rating} onChange={handleChange} required>
                            <option value="" disabled>Choose...</option>
                            <option value="5">Excellent (5)</option>
                            <option value="4">Very Good (4)</option>
                            <option value="3">Good (3)</option>
                            <option value="2">Fair (2)</option>
                            <option value="1">Poor (1)</option>
                        </select>
                    </div>
                </div>

                <div className="feedback__field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="6" placeholder="Share your thoughts..." value={formValues.message} onChange={handleChange} required />
                </div>

                <button type="submit" className="feedback__submit">Submit Feedback</button>
            </form>

            {submitted && (
                <div className="feedback__success">Thank you! Your feedback has been submitted successfully.</div>
            )}
        </div>
     );
}
 
export default FeedBack;
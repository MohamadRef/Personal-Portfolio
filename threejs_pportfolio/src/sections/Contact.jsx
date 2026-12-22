import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = ({ target: { name, value } }) => {
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('');
    
        try {
            await emailjs.send(
                'service_mail',
                'template_8kcv4cz',
                {
                    from_name: form.name,
                    to_name: 'Mohamad',
                    from_email: form.email,
                    to_email: 'mobos7wla@gmail.com',
                    message: form.message,
                },
                {
                    publicKey: '1jfBmwS5FXD_jmqJH',
                }
            );
    
            setLoading(false);
            setStatus('Thanks, your message has been sent.');
    
            setForm({
                name: '',
                email: '',
                message: '',
            });
        } catch (error) {
            console.error('EMAILJS ERROR:', error);
            setLoading(false);
            setStatus('Your message could not be sent right now. Please email me directly instead.');
        }
    };

    return (
        <section id="contact" className="c-space my-20">
            <div className="relative min-h-screen flex items-center justify-center flex-col">
                <img src="/assets/terminal.png" alt="" aria-hidden="true" className="absolute inset-0 h-screen w-full object-cover" />
                <div className="contact-container">
                    <h3 className="head-text">Let's talk</h3>
                    <p className="text-lg text-white-600 mt-3">
                        Have a project in mind or want to connect? Send me a note and I’ll get back to you.
                    </p>
                    <a className="contact-email" href="mailto:mobos7wla@gmail.com">mobos7wla@gmail.com</a>
                    <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-7">
                        <label className="space-y-3">
                            <span className="field-label">Full Name</span>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="field-input"
                                placeholder="Your Full Name"
                            />
                        </label>
                        <label className="space-y-3">
                            <span className="field-label">Email</span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="field-input"
                                placeholder="Your Email"
                            />
                        </label>
                        <label className="space-y-3">
                            <span className="field-label">Your Message</span>
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="field-input"
                                placeholder="Type your message here..."
                            />
                        </label>
                        <button className="field-btn" type="submit" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Message'}
                            <img src="/assets/arrow-up.png" alt="arrow-up" className="field-btn_arrow" />
                        </button>
                        <p className="text-sm text-white-600" aria-live="polite" role="status">{status}</p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;


import React, { useState } from 'react';

function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [msg, setMsg] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim().length < 5 || !/^[A-Za-z ]+$/.test(name.trim())) {
            setMsg("FAIL: Name must be at least 5 characters");
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setMsg("FAIL: Enter valid email format");
        }
        else if (!/^[0-9]{10}$/.test(phone)) {
            setMsg("FAIL: Phone must be 10 digits");
        }
        else {
            setMsg("SUCCESS: Form Submitted Successfully");
        }
    };

    return (
        <>
            <h2>Contact Form</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" onChange={e => setName(e.target.value)} />
                <br /><br />
                <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <br /><br />
                <input placeholder="Phone" onChange={e => setPhone(e.target.value)} />
                <br /><br />
                <button>Submit</button>
            </form>

            <h3 style={{color: msg.startsWith("SUCCESS") ? "green" : "red"}}>
                {msg}
            </h3>
        </>
    );
}

export default Contact;

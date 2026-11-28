
import React, { useState } from 'react';
import { z } from 'zod';

const schema = z.object({
    username: z.string().min(3, "Must be 3 characters"),
    email: z.string().email("Enter a valid email"),
    number: z.string().regex(/^[0-9]{10}$/, "Add valid 10 digit number")
});

function Registration() {
    const [formdata, setformdata] = useState({
        username: '', email: '', number: ''
    });

    const [error, seterror] = useState({});
    const [users, setusers] = useState([]);

    function handlesubmit(e) {
        e.preventDefault();

        const result = schema.safeParse(formdata);

        if (!result.success) {
            const fieldErrors = result.error.flatten().fieldErrors;
            console.log(fieldErrors);
            seterror(fieldErrors);
            return;
        }

        seterror({});
        setusers([...users, formdata]);
    }

    return (
        <>
            <h2>Registration Form</h2>

            <form onSubmit={handlesubmit}>
                <input placeholder="Username"
                    onChange={e => setformdata({...formdata, username:e.target.value})} />
                <p>{error.username}</p>

                <input placeholder="Email"
                    onChange={e => setformdata({...formdata, email:e.target.value})} />
                <p>{error.email}</p>

                <input placeholder="Mobile Number"
                    onChange={e => setformdata({...formdata, number:e.target.value})} />
                <p>{error.number}</p>

                <button type="submit">Register</button>
            </form>

            {users.map((user, i) => (
                <p key={i}>
                    {user.username} - {user.email} - {user.number}
                </p>
            ))}
        </>
    );
}

export default Registration;

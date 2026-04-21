"use client"; // Tells next this is a clinet component, we use hooks.

import { useEffect, useState } from "react";

export default function Home() {
    const [message, setMessage] = useState("Loading...");

    // useEffect just to fetch the path health.
    useEffect(() => {
        const fetchHealth = async () => {
            try {
                //send GET request to backend
                const response = await fetch("http://localhost:4000/health");
                const data = await response.json();
                //update state with backend message
                setMessage(data);
            } catch (error) {
                //in case of failiure, message.
                setMessage("Error connecting to backend");
            }
        };

        fetchHealth();
    }, []);

    return (
        <main>
            <h1 className="text-xl">Frontend talking to backend</h1>
            <p>{message}</p>
        </main>
    );
}

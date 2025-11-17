import React from "react";

export default function Gadgets() {
    return (
        <>
            <h1 style={{ textAlign: "center", color: "#4CAF50" }}>Gadgets Page</h1>
            <p style={{ textAlign: "center", fontSize: "18px", color: "#555" }}>
                Explore the latest gadgets available in our store.
            </p>
            <ul style={{listStyle:"inside"}}>
                <li style={{ margin: "10px 0", fontSize: "16px" }}><b>📱Smartphone</b></li>
                <li style={{ margin: "10px 0", fontSize: "16px" }}><b>⌚Smartwatch</b></li>
                <li style={{ margin: "10px 0", fontSize: "16px" }}><b>💻Laptop</b></li>
                <li style={{ margin: "10px 0", fontSize: "16px" }}><b>📷Camera</b></li>
            </ul>
        </>
    );
}

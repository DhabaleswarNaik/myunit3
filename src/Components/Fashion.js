import React from "react";

export default function Fashion() {
    return (
        <>
            <h1 style={{ textAlign: "center", color: "#811f65ff" }}>Fashion Page</h1>
            <p style={{ textAlign: "center", color: "#555" }}>Discover the latest trends in fashion.</p>
            <ul style={{ listStyle: "inside", padding: 0 }}>
                <li style={{ padding: "8px 0" }}><b>👕T-Shirts</b> </li>
                <li style={{ padding: "8px 0" }}><b>👖Jeans</b> </li>
                <li style={{ padding: "8px 0" }}><b>👗Dresses</b> </li>
                <li style={{ padding: "8px 0" }}><b>👟Sneakers</b> </li>
            </ul>
        </>
    );
}

import React from "react"

export default function Pending({text}) {
    const style = {
        backgroundColor: "#ee5e6fc6",
        color: "#fff",
        borderRadius: "20px",
        padding: "2px 5px",
        display: "inline-block",
    }
    return (
        <div className="text-center">
            <p style={style}>{text}</p>
        </div>
    )
}
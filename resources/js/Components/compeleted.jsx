import React from "react"

export default function Compeleted({text}) {
    const style = {
        backgroundColor: "#6ad15cc7",
        color: "#fff",
        borderRadius: "20px",
        padding: "2px 5px",
        display: "inline-block"
    }
    return (
        <div className="text-center">
            <p style={style}>{text}</p>
        </div>
    )
}
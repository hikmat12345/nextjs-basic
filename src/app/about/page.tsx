"use client"
import React, { useEffect } from 'react'

export default function Page() {
    useEffect(() => {
        console.log("test")

    }, [])
    return (
        <>
            {/* <img src="/fsdf.jp" /> */}
            <div>About Page</div>
        </>
    )
}

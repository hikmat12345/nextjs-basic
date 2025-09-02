"use client"
import React, { use } from 'react'

export default function Page({ params }: { params: any }) {
    const parameters: any = use(params);
    console.log(process.env.NEXT_PUBLIC_AWS_KEY)
    return (
        <div>single product detail page {parameters.id}</div>
    )
}

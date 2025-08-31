import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Home"
}

function HomePage() {
    return (
        <div>
            <h1>Hello Home Page</h1>
        </div>
    )
}

export default HomePage

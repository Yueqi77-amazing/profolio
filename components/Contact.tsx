"use client"
import { useState } from "react"
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/16/solid"

const EMAIL = "yueqiiamazon@gmail.com"

export default function Contact() {
    const [copied, setCopied] = useState(false)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch {
            window.location.href = `mailto:${EMAIL}`
        }
    }

    return (
        <div className='flex relative flex-col items-center text-center max-w-4xl px-8 py-32 mx-auto'>
            <p data-reveal className='section-label'>Contact</p>
            <div className='flex flex-col space-y-10 px-0 md:px-10'>
                <h4 data-reveal className="font-serif text-4xl md:text-5xl font-light tracking-wide text-center">
                    Let&apos;s build something
                    <span className="underline decoration-[#B9835A]/40 underline-offset-8"> together</span>
                </h4>
                <div data-reveal className="space-y-8">
                    <button
                        onClick={copy}
                        aria-label="Copy email address"
                        data-cursor="Copy"
                        className="group flex items-center space-x-5 mx-auto md:mx-0 rounded-full border border-[#B9835A]/25 px-6 py-3 transition-all duration-500 hover:border-[#B9835A] bg-white/60 hover:bg-white"
                    >
                        <EnvelopeIcon className="text-[#7A4B28] h-6 w-6" />
                        <span className="text-xl md:text-2xl">{EMAIL}</span>
                        <span className="text-xs uppercase tracking-[0.3em] text-[#7A4B28] w-16 text-left">
                            {copied ? "Copied" : "Copy"}
                        </span>
                    </button>
                    <a
                        href={`mailto:${EMAIL}`}
                        className="inline-block text-xs uppercase tracking-[0.3em] text-[#1C1713]/80 hover:text-[#7A4B28] transition-colors"
                    >
                        Or open your mail app
                    </a>
                    <div className="flex items-center space-x-5 justify-center md:justify-start">
                        <MapPinIcon className="text-[#7A4B28] h-6 w-6" />
                        <p className="text-xl md:text-2xl">Berlin, Germany</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

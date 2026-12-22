// import { motion } from "motion/react";
"use client"
import Link from 'next/link';

import { motion } from "motion/react";
import { SocialIcon } from 'react-social-icons';
import { EnvelopeIcon } from '@heroicons/react/24/solid';

export default function Header() {
    return (
        <header className='sticky top-0 z-40 p-5 flex justify-between max-w-7xl mx-auto xl:items-center'>
            <motion.div
                initial={{
                    x: -500,
                    opacity: 0,
                    scale: 0.5
                }}

                animate={{
                    x: 0
                    , opacity: 1,
                    scale: 1
                }}
                transition={{
                    duration: 1.2
                }}



                className="flex flex-row items-center">
                <SocialIcon url="https://www.linkedin.com/in/qiqizhang7777/" fgColor="#B9835A"
                    bgColor="transparent" />
                <SocialIcon url="https://github.com/Yueqi77-amazing" fgColor="#B9835A"
                    bgColor="transparent" />
                <SocialIcon url="https://www.xiaohongshu.com/user/profile/5d3db84b000000001202ecd6" fgColor="#B9835A"
                    bgColor='transparent' />
                <SocialIcon url="https://space.bilibili.com/511356361" label="bilibili" fgColor="#B9835A"
                    bgColor='transparent' />

            </motion.div>
            <motion.div
                initial={{ x: 500, opacity: 0, scale: 0.5 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
            >
                <Link
                    href="#contact"
                    className="flex flex-row items-center gap-2 px-3 text-[#1C1713] cursor-pointer"
                >
                    <EnvelopeIcon className="h-6 w-6 text-[#B9835A]" aria-hidden="true" />
                    <span className="uppercase hidden md:inline-flex text-sm text-[#1C1713]/85">
                        GET IN TOUCH
                    </span>
                </Link>
            </motion.div>
        </header>
    )
}
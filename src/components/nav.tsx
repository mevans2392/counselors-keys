"use client";
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Nav() {
    const [open, setOpen] = useState(false);
    return (
        <nav className="bg-red-500 h-30 grid grid-cols-2 grid-rows-1 text-white relative">
            <div className="md:flex md:justify-start md:items-center md:pl-[50px]">
                <Link href="/">
                    <Image
                        src="/RCCSlogo.svg"
                        alt="RCCS Logo"
                        width={100}
                        height={100}
                    />
                </Link>
            </div>
            {/* desktop nav links */}
            <ul className="
                hidden 
                md:h-full md:flex md:flex-row md:justify-end md:items-center md:gap-8 md:pr-8 md:text-xl">
                <li><Link href="/nav/resources">Resources</Link></li>
                <li>Videos</li>
                <li>Counseling Plan</li>
                <li>FAQ</li>
                <li>Contact Info</li>
            </ul>

            {/* mobile hamburger button */}
            <button className="md:hidden flex justify-end pr-4" onClick={() => setOpen(!open)}>
                {open ? <X size={30} /> : <Menu size={30} />}
            </button>

            {/* mobile nav links */}
            <div className="absolute right-0 top-6 pr-4 md:hidden">
                {open && (
                    <ul className="flex flex-col bg-red-500 justify-end items-end gap-4 px-4 pb-4 text-lg md:hidden">
                        <li><Link href="/nav/resources">Resources</Link></li>
                        <li><Link href="/nav/videos">Videos</Link></li>
                        <li>Counseling Plan</li>
                        <li>FAQ</li>
                        <li>Contact Info</li>
                    </ul>
                )}
            </div>
        </nav>
    )
}
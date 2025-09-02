"use client";
import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary text-white relative w-full  ">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center relative">
        {/* -------- Left (Hamburger + Desktop Nav) -------- */}
        <div className="flex items-center gap-4">

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >

            {isOpen ? (
              <XMarkIcon className="h-6 w-6 text-gray-100" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-gray-100" />
            )}
          </button>

          {/* Desktop Nav */}
          <ul className="hidden md:flex gap-6 text-md font-medium header-custom">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/doctors">Doctors</Link>
            </li>
            <li>
              <Link href="/news">News</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>


        <div className="absolute left-1/2 transform -translate-x-1/2 bg-white Icon-custom">
          <img
            src="/icons/icon.png"
            alt="Kasthamandap Logo"
            className="w-[11rem] h-auto"
          />
        </div>

        {/* -------- Right side -------- */}
        <div className="flex items-center ml-auto gap-4">
          <img
            src="/icons/search.svg"
            alt="Search"
            className="w-[20px] h-[20px]"
          />
          <button className="bg-secondary text-gray-600 px-4 py-2 rounded-3xl font-medium hidden sm:block">
            Appointment
          </button>
        </div>
      </div>

      {/* -------- Mobile Dropdown -------- */}
      {isOpen && (
        <div className="md:hidden bg-primary px-4 py-4">
          <ul className="flex flex-col gap-4 text-md font-medium">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/doctors">Doctors</Link>
            </li>
            <li>
              <Link href="/news">News</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

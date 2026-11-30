"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Transactions", href: "/#transactions" },
  { label: "Chart", href: "/#chart" },
];

export default function Navbar() {
  const [activeHash, setActiveHash] = useState<"/#transactions" | "/#chart">(
    "/#transactions",
  );
  return (
    <nav className="p-3 sticky top-0 bg-white opacity-90 z-10">
      <div className="flex items-center justify-between gap-10 max-w-4xl mx-auto ">
        <Link href={"/"} className="flex items-end gap-1">
          <Image
            src={"/logo.png"}
            alt="genius-expense"
            width={32}
            height={32}
            className="w-8 h-8 object-cover"
          />
          <p className="text-xl font-semibold">Genius Expense</p>
        </Link>
        <div className="flex items-center space-x-0.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() =>
                setActiveHash((prev) =>
                  prev === "/#transactions" ? "/#chart" : "/#transactions",
                )
              }
            >
              <p
                className={clsx(
                  `px-1 sm:px-3 hover:border-b duration-200 cursor-pointer border-amber-400 text-sm`,
                  activeHash === `${link.href}` ? "border-b" : "",
                )}
              >
                {link.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

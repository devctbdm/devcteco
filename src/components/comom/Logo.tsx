"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
}

const Logo = ({ className }: LogoProps) => {
  return (
    <Link href="/">
      <motion.div
        className={cn("flex items-center gap-2 cursor-pointer", className)}
        initial="base"
        whileHover="hover"
      >
        <motion.div className="relative">
          {/* Pulsing notification dot */}
          <motion.div
            className="absolute -top-1.5 -right-1 w-3 h-3 bg-orange-500 rounded-full z-10"
            variants={{
              base: { scale: 1, opacity: 1 },
              hover: { scale: [1, 1.2, 1.1, 1], opacity: [1, 0.9, 0.8, 1] },
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />

          {/* Glowing ring effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-full bg-green-400/20 blur-md"
            variants={{
              base: { scale: 0, opacity: 0 },
              hover: { scale: 1.5, opacity: 1 },
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Shopping cart with bounce and rotation */}
          <motion.div
            variants={{
              base: { rotate: 0, y: 0 },
              hover: {
                rotate: [0, -10, 10, -10, 0],
                y: [0, -4, 0],
              },
            }}
            transition={{ duration: 0.5 }}
          >
            <ShoppingCart
              className="w-8 h-8 text-shop_btn_dark_green dark:text-green-400"
              strokeWidth={2.5}
            />
          </motion.div>
        </motion.div>

        {/* Text with stagger effect */}
        <motion.h2 className="text-green-700 dark:text-green-400 font-bold text-xl flex">
          <motion.span
            className="text-shop_btn_green inline-block"
            variants={{
              base: { y: 0, color: "currentColor" },
              hover: {
                y: [0, -3, 0],
                scale: [1, 1.05, 1],
              },
            }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            Devct
          </motion.span>

          <motion.span
            className="bg-linear-to-r from-orange-500 to-green-500 bg-clip-text text-transparent inline-block"
            variants={{
              base: {
                y: 0,
                backgroundPosition: "0% 50%",
              },
              hover: {
                y: [0, -3, 0],
                scale: [1, 1.05, 1],
                backgroundPosition: "100% 50%",
              },
            }}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{ backgroundSize: "200% 200%" }}
          >
            Eco
          </motion.span>
        </motion.h2>

        {/* Underline effect */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-orange-500 to-green-500"
          variants={{
            base: { scaleX: 0, opacity: 0 },
            hover: { scaleX: 1, opacity: 1 },
          }}
          transition={{ duration: 0.3 }}
          style={{ originX: 0 }}
        />
      </motion.div>
    </Link>
  );
};

export default Logo;

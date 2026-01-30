"use client";
import Container from "@/components/comom/Container";
import Logo from "@/components/comom/Logo";
import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import headerNavItems from "@/constants/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const getSigninUrl = () => {
    return pathname === "/signin" ? "/signup" : "/signin";
  };
  return (
    <header className="border-b py-2">
      <Container className="flex items-center justify-between">
        <Logo />
        {/* navitems  */}
        <div className=" gap-4 hidden md:flex">
          {headerNavItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                "hover:text-green-600 block group  relative",
                pathname === item.href && "text-green-600",
              )}
            >
              {item.title}
              <span
                className={cn(
                  "absolute bottom-0 left-1/2 w-0 group-hover:w-1/2 h-0.5 bg-green-600 hoverEffect",
                  pathname === item.href && "w-1/2",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 right-1/2 w-0 group-hover:w-1/2 h-0.5 bg-green-600 hoverEffect",
                  pathname === item.href && "w-1/2",
                )}
              />
            </Link>
          ))}
        </div>
        {/* end navitems */}
        {/* sign in and signup  */}
        <div className="flex gap-4">
          <div className="flex gap-4">
            <Button asChild variant={"default"} className="">
              <Link href={getSigninUrl()}>
                {getSigninUrl() === "/signin" ? "Sign In" : "Sign Up"}
              </Link>
            </Button>
            <Button asChild variant={"outline"} className="">
              <Link href={getSigninUrl() === "/signin" ? "/signup" : "/signin"}>
                {getSigninUrl() === "/signin" ? "Sign Up" : "Sign In"}
              </Link>
            </Button>
          </div>
          <ModeToggle />
        </div>
        {/* end sign in and signup */}
      </Container>
    </header>
  );
};

export default Header;

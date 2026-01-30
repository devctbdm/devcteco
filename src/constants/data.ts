export interface HeaderNavItemProps {
  title: string;
  href: string;
}

const headerNavItems: HeaderNavItemProps[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Shop",
    href: "/shop",
  },
  {
    title: "Hot Deals",
    href: "/hot-deals",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default headerNavItems;

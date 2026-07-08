import Link from "next/link"
import { ShoppingBag } from "lucide-react"

interface FooterNavItem {
  label: string
  href: string
  badge?: string
}

interface FooterNavCategory {
  label: string
  items: FooterNavItem[]
}

const footerNavList: FooterNavCategory[] = [
  {
    label: "Shop",
    items: [
      { label: "New Arrivals", href: "/shop/new-arrivals" },
      { label: "Best Sellers", href: "/shop/best-sellers" },
      { label: "Sale", href: "/shop/sale", badge: "New" },
      { label: "Women", href: "/shop/women" },
      { label: "Men", href: "/shop/men" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Our Story", href: "/our-story" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Blog", href: "/blog" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Style Guide", href: "/style-guide" },
      { label: "Gift Cards", href: "/gift-cards" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    label: "Use cases",
    items: [
      { label: "Weddings", href: "/edits/weddings" },
      { label: "Workwear", href: "/edits/workwear" },
      { label: "Streetwear", href: "/edits/streetwear" },
      { label: "Athleisure", href: "/edits/athleisure" },
      { label: "Occasion Wear", href: "/edits/occasion-wear" },
      { label: "Gifting", href: "/edits/gifting" },
    ],
  },
  {
    label: "Social",
    items: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "TikTok", href: "https://tiktok.com" },
      { label: "Pinterest", href: "https://pinterest.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "YouTube", href: "https://youtube.com" },
      { label: "X", href: "https://x.com" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Returns Policy", href: "/legal/returns" },
      { label: "Shipping Policy", href: "/legal/shipping" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Contact", href: "/contact" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t-4 border-black bg-violet-400">
      <div className="mx-auto max-w-[1400px] px-4 py-10 md:px-8 md:py-14">
        <nav>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-4">
            {footerNavList.map((category, i) => (
              <li key={category.label} className="relative">
                {i > 0 && (
                  <span className="absolute -left-3 top-0 hidden h-full border-l-2 border-dashed border-black/30 lg:block" />
                )}
                <h4 className="font-display text-2xl leading-none tracking-wide text-black">
                  {category.label}
                </h4>
                <div
                  className="my-3 h-0 border-t-2 border-dashed border-black/40"
                  aria-hidden="true"
                />
                <ul className="flex flex-col gap-2.5">
                  {category.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-baseline gap-1.5 text-[15px] font-bold text-black/80 transition-colors hover:text-black"
                      >
                        <span className="border-b border-transparent group-hover:border-black">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="rounded-none border-2 border-black bg-amber-400 px-1 py-px text-[9px] font-black uppercase leading-none text-black">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 border-t-4 border-black pt-6">
          <div className="flex flex-col gap-4 border-4 border-black bg-black px-5 py-4 text-white md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-6 w-6 shrink-0" strokeWidth={2.5} />
              <span className="font-display text-2xl leading-none tracking-wide">
                3M STORE
              </span>
            </div>

            <div
              className="hidden h-6 flex-1 md:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, white 0 2px, transparent 2px 5px, white 5px 8px, transparent 8px 9px, white 9px 12px, transparent 12px 15px)",
              }}
              aria-hidden="true"
            />

            <div className="flex items-center gap-4 font-mono text-xs tracking-wider text-white/70">
              <span>SKU 3M-2026-BLK</span>
              <span className="hidden md:inline">·</span>
              <span>© 2026 ALL RIGHTS RESERVED</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
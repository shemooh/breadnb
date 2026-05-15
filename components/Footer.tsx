const footerLinks = {
  'Products': ['Bedding', 'Bath & Spa', 'Tableware', 'Amenities', 'Lighting', 'Bar & Drink', 'Security', 'Furniture'],
  'Company':  ['About Us', 'Our Suppliers', 'Sustainability', 'Careers', 'Press'],
  'Support':  ['Help Centre', 'Delivery Info', 'Returns Policy', 'Bulk Orders', 'Contact Us'],
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">B</span>
              </div>
              <span className="text-[17px] font-semibold tracking-[-0.03em] text-black">BreadNb</span>
            </div>
            <p className="text-[13px] text-black/45 leading-[1.6] mb-5">
              {"Cebu's premier hospitality supply partner. Local products, fast delivery, fair prices."}
            </p>
            <div className="flex gap-3">
              {['FB', 'IG', 'LI'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-[10px] font-bold text-black/40 hover:bg-black hover:text-white hover:border-black transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-black mb-4">{heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-black/45 hover:text-black transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-black/[0.06] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-black/35">
            © {new Date().getFullYear()} BreadNb. All rights reserved. Cebu, Philippines.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" className="text-[12px] text-black/35 hover:text-black transition-colors">{l}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}

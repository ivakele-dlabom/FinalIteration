import {useNavigate} from "react-router-dom";


export default function SubNav() {

    // TODO: We must create pages for these links
    const navigate = useNavigate();
    const links = [
        { label: "Landing page", href: "/home" },
        { label: "View All Animals", href: "/animals-list" },
        { label: "Browse All Activities", href: "/activities" },
        { label: "Your Lifelist", href: "/life-list" },
        { label: "View Expert Info", href: "/experts" },
    ];
  return (
    <nav className="w-full bg-white border-b border-neutral-200">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-6 py-4 flex-wrap">
        {links.map((link, i) => (
          <div key={i+""} className="flex items-center gap-6">
            {/*<a*/}
            {/*  href={link.href}*/}
            {/*  className="text-sm font-bold tracking-wide text-neutral-900 uppercase hover:text-shadow-neutral-500 hover:font-bold"*/}
            {/*>*/}
            {/*  {link.label}*/}
            {/*</a>*/}
            {/*{i < links.length - 1 && (*/}
            {/*  <span className="h-4 w-px bg-neutral-300" aria-hidden="true" />*/}
            {/*)}*/}
              <button className={"text-sm font-bold tracking-wide text-neutral-900 uppercase hover:cursor-pointer hover:text-shadow-neutral-500 hover:font-bold"} onClick={() => navigate(link.href)}>{link.label}</button>
          </div>
        ))}
      </div>
    </nav>
  );
}

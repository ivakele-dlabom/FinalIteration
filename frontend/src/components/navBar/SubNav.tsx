import {useNavigate} from "react-router-dom";
import {useModal as useExpertModal} from "@/Components/view-expert-info/ExpertModalContext.tsx";


export default function SubNav() {

    const navigate = useNavigate();
    const {openModal: openExpertModal} = useExpertModal();

    const links: { label: string; onClick: () => void }[] = [
        { label: "View All Species", onClick: () => navigate("/animals-list") },
        { label: "View All Animals", onClick: () => navigate("/animals-list") },
        { label: "Browse Activities", onClick: () => navigate("/activities") },
        { label: "Your Life List", onClick: () => navigate("/life-list") },
        { label: "View Expert Info", onClick: () => openExpertModal() },
    ];
  return (
    <nav className="w-full bg-white border-b border-neutral-200">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-6 py-4 flex-wrap">
        {links.map((link, i) => (
          <div key={i+""} className="flex items-center gap-6">
              <button className={"text-sm font-bold tracking-wide text-neutral-900 uppercase hover:cursor-pointer hover:text-shadow-neutral-500 hover:font-bold"} onClick={link.onClick}>{link.label}</button>
              {i < links.length - 1 && (
                <span className="h-4 w-px bg-neutral-300" aria-hidden="true" />
              )}
          </div>
        ))}
      </div>
    </nav>
  );
}

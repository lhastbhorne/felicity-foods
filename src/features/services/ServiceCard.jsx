import { ArrowUpRight } from "lucide-react";

function ServiceCard({ icon: Icon, title, description, items }) {
  return (
    <article className="group rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#123D2B]/10 transition-colors group-hover:bg-[#123D2B]">
        <Icon
          size={27}
          className="text-[#123D2B] transition-colors group-hover:text-white"
        />
      </div>

      <h3 className="mt-6 text-xl font-bold text-gray-900">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">{description}</p>

      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm text-gray-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#245B3E]" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center justify-end">
        <ArrowUpRight
          size={20}
          className="text-[#245B3E] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </article>
  );
}

export default ServiceCard;

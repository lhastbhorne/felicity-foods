function ValueCard({ icon: Icon, title, description }) {
  return (
    <article className="rounded-2xl bg-white border border-gray-100 p-7 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#123D2B]/10">
        <Icon size={26} className="text-[#123D2B]" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-gray-900">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">{description}</p>
    </article>
  );
}

export default ValueCard;

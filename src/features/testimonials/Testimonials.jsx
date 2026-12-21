import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Customer Name",
    location: "Lagos, Nigeria",
    message:
      "The shopping process was smooth and convenient. I appreciated the attention given to my shopping list.",
  },
  {
    id: 2,
    name: "Customer Name",
    location: "United Kingdom",
    message:
      "It was reassuring to have someone handle the shopping and delivery arrangements for my loved ones.",
  },
  {
    id: 3,
    name: "Customer Name",
    location: "Abuja, Nigeria",
    message:
      "A convenient way to get everyday essentials without the stress of handling everything myself.",
  },
];

function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#245B3E]">
            Customer Experiences
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#123D2B] sm:text-4xl">
            What people say about us
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            We believe a great shopping experience starts with understanding
            what matters to our customers.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="rounded-2xl border border-gray-100 bg-[#F5F2E9] p-7"
            >
              <Quote size={30} className="text-[#245B3E]" />

              <div className="mt-5 flex gap-1" aria-label="Sample rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="fill-[#E8B85C] text-[#E8B85C]"
                  />
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-gray-700">
                "{testimonial.message}"
              </p>

              <div className="mt-7 border-t border-gray-200 pt-5">
                <h3 className="font-bold text-[#123D2B]">{testimonial.name}</h3>
                <p className="mt-1 text-xs text-gray-500">
                  {testimonial.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

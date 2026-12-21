import {
  MapPin,
  ArrowRight,
  Truck,
  ShoppingBasket,
  PackageCheck,
} from "lucide-react";
import { Link } from "react-router";

function ServiceAreas() {
  return (
    <section className="overflow-hidden bg-[#F5F2E9] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#123D2B]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#245B3E]">
            <MapPin size={15} />
            Where We Serve
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#123D2B] sm:text-4xl lg:text-5xl">
            Bringing your everyday essentials closer to you.
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
            Whether you're shopping for yourself or sending essentials to
            someone you love, Felicity Food Ventures makes the process
            convenient. Explore our store and let us help you get what you need.
          </p>

          {/* Delivery Information */}
          <div className="mt-9 rounded-2xl border border-[#245B3E]/15 bg-white p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#123D2B]">
                <Truck size={23} className="text-white" />
              </div>

              <div>
                <h3 className="font-bold text-[#123D2B]">
                  Delivery arrangements
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Have a preferred delivery address? Contact us to confirm
                  service availability and delivery arrangements for your area.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#123D2B] px-7 py-4 text-sm font-semibold !text-white transition-colors hover:bg-[#245B3E]"
          >
            Explore Our Store
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Visual Information Panel */}
        <div className="relative overflow-hidden rounded-3xl bg-[#123D2B] p-8 text-white sm:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border-[35px] border-white/5" />

          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8B85C]">
              <ShoppingBasket size={28} className="text-[#123D2B]" />
            </div>

            <h3 className="mt-8 text-2xl font-bold sm:text-3xl">
              Shopping made convenient, wherever life takes you.
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Get your shopping sorted and arrange delivery to the people and
              places that matter.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <ShoppingBasket size={19} className="text-[#E8B85C]" />
                </div>

                <div>
                  <h4 className="font-semibold">Browse and shop</h4>
                  <p className="mt-1 text-xs text-white/60">
                    Explore our available products.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Truck size={19} className="text-[#E8B85C]" />
                </div>

                <div>
                  <h4 className="font-semibold">Arrange delivery</h4>
                  <p className="mt-1 text-xs text-white/60">
                    Confirm your preferred delivery location.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <PackageCheck size={19} className="text-[#E8B85C]" />
                </div>

                <div>
                  <h4 className="font-semibold">Receive your shopping</h4>
                  <p className="mt-1 text-xs text-white/60">
                    Get your essentials delivered.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-white/15 pt-6">
              <p className="text-sm font-semibold text-[#E8B85C]">
                Felicity Food Ventures
              </p>

              <p className="mt-1 text-xs text-white/60">
                A product of ASFelicity Ventures Limited.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceAreas;

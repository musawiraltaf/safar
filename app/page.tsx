import Link from "next/link";
import { hotels } from "@/data/hotels";
import { Action, HotelCard, StayPhoto } from "@/components/Shared";

export const metadata = {
  title: "Independent hotels in Pakistan",
  description:
    "Compare independent hotels in five Pakistani destinations and choose a room.",
};

export default function Home() {
  const featuredHotel = hotels[0];
  const featuredRoom = featuredHotel.rooms[0];
  return (
    <>
      <section className="cover">
        <div className="cover-copy">
          <p className="cover-label">Independent hotels in Pakistan</p>
          <h1>Where would you like to wake up?</h1>
          <p>
            Orchard lodges in Hunza, courtyard rooms in Lahore, and quiet stays
            along the Indus.
          </p>
          <Action href="/hotels">Explore hotels</Action>
        </div>
        <figure className="cover-photo">
          <StayPhoto
            src={featuredRoom.image}
            alt="Sunlit timber bedroom with mountain views through tall windows"
            priority
          />
          <figcaption>
            <Link href={"/rooms/" + featuredRoom.id}>
              Inside Apricot House · Hunza <span aria-hidden="true">↗</span>
            </Link>
          </figcaption>
        </figure>
      </section>
      <section className="py-10">
        <div className="section-title">
          <h2>Featured stays</h2>
          <Link href="/hotels">
            All 15 hotels <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.slice(0, 3).map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>
    </>
  );
}

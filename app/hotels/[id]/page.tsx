import { notFound } from "next/navigation";
import { hotels, money } from "@/data/hotels";
import { StayPhoto, Back, Heading, Action } from "@/components/Shared";
type Props = { params: Promise<{ id: string }> };
async function getHotel(params: Props["params"]) {
  const { id } = await params;
  return hotels.find((h) => h.id === id) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const h = await getHotel(params);
  return { title: h.name, description: h.description };
}
export default async function HotelDetail({ params }: Props) {
  const hotel = await getHotel(params);
  return (
    <>
      <Back href="/hotels">All hotels</Back>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
        <div>
          <Heading
            label={hotel.city + " · " + hotel.region}
            title={hotel.name}
            description={hotel.description}
          />
          <p className="small">{hotel.style}</p>
        </div>
        <div className="aspect-[1.65] overflow-hidden rounded-sm">
          <StayPhoto
            src={hotel.image}
            alt={"Exterior or courtyard representing " + hotel.name}
            priority
          />
        </div>
      </div>
      <h2 className="mt-12 mb-5">Choose your room</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {hotel.rooms.map((room) => (
          <article key={room.id} className="panel">
            <p className="eyebrow mb-2">Up to {room.capacity} guests</p>
            <h3>{room.name}</h3>
            <p className="small mt-2">
              {room.amenities.slice(0, 2).join(" · ")}
            </p>
            <p className="my-4">
              <strong>{money(room.rate)}</strong> / night
            </p>
            <Action href={"/rooms/" + room.id}>View room</Action>
          </article>
        ))}
      </div>
    </>
  );
}

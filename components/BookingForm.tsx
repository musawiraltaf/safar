"use client";
import { useState, type FormEvent } from "react";
import { money, type Hotel, type Room } from "@/data/hotels";
import { Action, StayPhoto } from "./Shared";
interface BookingProps {
  hotel: Hotel;
  room: Room;
}
interface Errors {
  arrival?: string;
  departure?: string;
  name?: string;
}
function localToday() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}
function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "T00:00:00Z"));
}
export default function BookingForm({ hotel, room }: BookingProps) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const errors: Errors = {};
  if (!arrival) errors.arrival = "Choose a check-in date.";
  else if (arrival < localToday())
    errors.arrival = "Check-in must be today or later.";
  if (!departure) errors.departure = "Choose a checkout date.";
  else if (arrival && departure <= arrival)
    errors.departure = "Checkout must be after check-in.";
  if (!name.trim()) errors.name = "Enter the guest’s name.";
  const nights =
    arrival && departure && !errors.arrival && !errors.departure
      ? (Date.parse(departure) - Date.parse(arrival)) / 86400000
      : 0;
  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) setConfirmed(true);
  }
  if (confirmed)
    return (
      <section className="panel max-w-2xl" aria-live="polite">
        <p className="eyebrow">Booking confirmed</p>
        <h2 className="mt-3">Your stay at {hotel.name}</h2>
        <p className="my-4">
          {name.trim()} · {room.name}
          <br />
          {displayDate(arrival)} – {displayDate(departure)}
        </p>
        <p className="mb-5">
          {nights} {nights === 1 ? "night" : "nights"} ·{" "}
          <strong>{money(nights * room.rate)}</strong>
        </p>
        <p className="small mb-5">
          This is a simulated reservation. No payment was taken.
        </p>
        <Action href="/hotels">Explore more hotels</Action>
      </section>
    );
  return (
    <div className="grid items-start gap-6 md:grid-cols-[1.2fr_1fr]">
      <form noValidate onSubmit={confirm} className="panel">
        <h2 className="">Guest and dates</h2>
        <div className="my-5 grid gap-4 sm:grid-cols-2">
          <label className="field sm:col-span-2">
            Guest name
            <input
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={submitted && !!errors.name}
            />
            {submitted && errors.name && (
              <span role="alert" className="error">
                {errors.name}
              </span>
            )}
          </label>
          <label className="field">
            Check-in
            <input
              type="date"
              required
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              aria-invalid={submitted && !!errors.arrival}
            />
            {submitted && errors.arrival && (
              <span role="alert" className="error">
                {errors.arrival}
              </span>
            )}
          </label>
          <label className="field">
            Checkout
            <input
              type="date"
              required
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              aria-invalid={submitted && !!errors.departure}
            />
            {arrival && (
              <span className="small">
                Choose a checkout date after your check-in date.
              </span>
            )}
            {submitted && errors.departure && (
              <span role="alert" className="error">
                {errors.departure}
              </span>
            )}
          </label>
        </div>
        <div className="mb-5 border-y border-line py-4" aria-live="polite">
          {nights > 0 ? (
            <>
              <p className="small">
                {money(room.rate)} × {nights}{" "}
                {nights === 1 ? "night" : "nights"}
              </p>
              <p className="mt-1 ">
                Total <strong>{money(nights * room.rate)}</strong>
              </p>
            </>
          ) : (
            <p className="small">Choose valid dates to see your total.</p>
          )}
        </div>
        <button type="submit" className="primary">
          Confirm booking
        </button>
      </form>
      <aside className="panel">
        <div className="aspect-[2.4] overflow-hidden rounded-md">
          <StayPhoto
            src={room.image}
            alt={"Representative interior of the " + room.name}
          />
        </div>
        <p className="eyebrow mt-4">{hotel.city}</p>
        <h3 className="mt-1">{hotel.name}</h3>
        <p>{room.name}</p>
        <p className="small mt-2">
          Up to {room.capacity} guests · {money(room.rate)} / night
        </p>
      </aside>
    </div>
  );
}

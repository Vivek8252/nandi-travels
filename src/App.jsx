import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Nandi Travels Varanasi" className="w-14 h-14 object-contain" />
            <div>
              <h1 className="text-2xl font-extrabold">Nandi Travels Varanasi</h1>
              <p className="text-sm text-gray-500">Reliable taxi & tour services — Varanasi, UP</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+917268838241" className="px-4 py-2 bg-amber-500 text-white rounded-md font-semibold">Call: 7268838241</a>
            <a href="https://g.page/r/CePVpJMvFSXlEBM/review" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md text-sm">Google Reviews</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid gap-12">
        <section className="grid md:grid-cols-2 gap-8 items-center bg-white p-8 rounded-2xl shadow">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Safe, Comfortable & Affordable Rides in Varanasi</h2>
            <p className="text-gray-600 mb-6">Nandi Travels provides taxi services, outstation trips, airport transfers, and guided local tours across Varanasi and nearby cities. Trusted drivers, clean cars, and on-time service.</p>

            <ul className="grid gap-3 list-inside text-sm text-gray-700">
              <li>• Maruti Dzire, Swift, Innova (well maintained)</li>
              <li>• Airport transfers & hourly rentals</li>
              <li>• Temple & local city tours (Vishwanath Temple, Dashashwamedh Ghat etc.)</li>
              <li>• Transparent fares, GST-ready invoices</li>
            </ul>

            <div className="mt-6 flex gap-3">
              <a href="tel:+917268838241" className="px-5 py-3 bg-indigo-600 text-white rounded-md font-semibold">Book a Ride</a>
              <a href="#contact" className="px-5 py-3 border rounded-md font-medium">Contact Us</a>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden">
            <img alt="Varanasi Taxi" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop" className="w-full h-64 object-cover" />
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Outstation Trips</h3>
            <p className="text-sm text-gray-600">Comfortable long distance rides with experienced drivers — day trips and multi-day tours available.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Airport Transfers</h3>
            <p className="text-sm text-gray-600">Punctual pick-up and drop to Lal Bahadur Shastri Airport (VNS) — flight tracking on request.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">Local Tours</h3>
            <p className="text-sm text-gray-600">Guided half-day and full-day tours for temples, ghats, and cultural spots in Varanasi.</p>
          </div>
        </section>

        <section className="bg-white p-8 rounded-2xl shadow grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-bold mb-3">Quick Booking</h3>
            <p className="text-sm text-gray-600 mb-4">Fill the form and we’ll call you to confirm the details.</p>
            <form className="grid gap-3">
              <input className="border p-3 rounded-md" placeholder="Your name" />
              <input className="border p-3 rounded-md" placeholder="Phone number" defaultValue="7268838241" />
              <input className="border p-3 rounded-md" placeholder="Pick-up location" />
              <input className="border p-3 rounded-md" placeholder="Drop location / Tour" />
              <button type="button" className="mt-2 px-4 py-3 bg-amber-500 text-white rounded-md font-semibold">Request Call</button>
            </form>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3">Where to find us</h3>
            <p className="text-sm text-gray-600 mb-4">Address: The Lion gym Samneghat, Hariom Nagar Colony Rd, Lanka, Varanasi, Uttar Pradesh 221005</p>
            <div className="w-full h-64 rounded-md overflow-hidden border">
              <iframe
                title="Nandi Travels location"
                src="https://www.google.com/maps?q=The+Lion+gym+Samneghat+Hariom+Nagar+Colony+Rd+Lanka+Varanasi&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="mt-4 flex gap-3">
              <a href="mailto:viveksinghsunny03@gmail.com" className="px-4 py-2 border rounded-md">Email us</a>
              <a href="https://g.page/r/CePVpJMvFSXlEBM/review" target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border rounded-md">Write a review</a>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-xl font-bold mb-4">Why customers choose Nandi Travels</h3>
          <ul className="grid gap-3 text-sm text-gray-600">
            <li>• Clean, sanitized vehicles</li>
            <li>• Experienced & polite drivers</li>
            <li>• Transparent billing & GST invoices</li>
            <li>• Local knowledge & safe routes</li>
          </ul>
        </section>

        <section id="testimonials" className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-xl font-bold mb-4">Customer reviews (sample)</h3>
          <blockquote className="border-l-4 border-amber-300 pl-4 text-gray-700">"Great service, punctual and clean cars — recommended!" — Ramesh</blockquote>
        </section>

      </main>

      <footer id="contact" className="bg-indigo-900 text-white mt-12">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold text-lg">Nandi Travels Varanasi</h4>
            <p className="text-sm mt-2">The Lion gym Samneghat, Hariom Nagar Colony Rd, Lanka, Varanasi, Uttar Pradesh 221005</p>
            <p className="mt-2 text-sm">Phone: <a href="tel:+917268838241" className="underline">7268838241</a></p>
            <p className="mt-1 text-sm">Email: <a href="mailto:viveksinghsunny03@gmail.com" className="underline">viveksinghsunny03@gmail.com</a></p>
          </div>

          <div>
            <h4 className="font-bold text-lg">Hours</h4>
            <p className="text-sm mt-2">Open 24/7 for bookings & airport transfers</p>
          </div>

          <div>
            <h4 className="font-bold text-lg">Quick links</h4>
            <ul className="text-sm mt-2 space-y-2">
              <li><a href="#" className="underline">Book a ride</a></li>
              <li><a href="https://g.page/r/CePVpJMvFSXlEBM/review" target="_blank" rel="noreferrer" className="underline">Google Reviews</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center text-sm bg-indigo-800 py-3">© {new Date().getFullYear()} Nandi Travels Varanasi — All rights reserved</div>
      </footer>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SpeedoOrdering() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("Collection");

  // Event form state
  const [eventName, setEventName] = useState("");
  const [eventPhone, setEventPhone] = useState("");
  const [eventType, setEventType] = useState("Event");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [packageType, setPackageType] = useState("Basic");

  useEffect(() => {
    fetch("YOUR_GOOGLE_SHEET_API_LINK")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const updateQty = (id, change) => {
    setCart(cart.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + change) } : i));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const yocoOrderLink = `https://pay.yoco.com/r/2beML5/YOUR_LINK?amount=${total * 100}`;

  const generateWhatsAppLink = () => {
    const orderItems = cart.map(item => `- ${item.name} x${item.qty}`).join("%0A");
    return `https://wa.me/27606102051?text=Order:%0A${orderItems}%0ATotal:R${total}%0A${type}%0A${name}%0A${phone}`;
  };

  const generateEventBookingLink = () => {
    const message = `EVENT BOOKING REQUEST - SPEEDO JUICE BAR%0A%0AName: ${eventName}%0APhone: ${eventPhone}%0AType: ${eventType}%0APackage: ${packageType}%0ADate: ${eventDate}%0ALocation: ${eventLocation}%0A%0APlease confirm availability.`;
    return `https://wa.me/27606102051?text=${message}`;
  };

  const generateConfirmationMessage = () => {
    const msg = `BOOKING CONFIRMED - SPEEDO JUICE BAR%0A%0AHi ${eventName}, your ${packageType} booking for ${eventDate} at ${eventLocation} is confirmed.%0AWe look forward to serving you!`;
    return `https://wa.me/27606102051?text=${msg}`;
  };

  const yocoDepositLink = "https://pay.yoco.com/r/2beML5";

  return (
    <div className="p-6 space-y-10">

      <section className="text-center">
        <h1 className="text-4xl font-bold">🧃 Speedo Juice Bar</h1>
        <p>Order Fresh. Fast. Easy.</p>
      </section>

      {/* EVENT GALLERY */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">🎉 Our Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <img src="/images/event1.jpg" className="rounded-2xl" />
          <img src="/images/event2.jpg" className="rounded-2xl" />
          <img src="/images/event3.jpg" className="rounded-2xl" />
        </div>
      </section>

      {/* PRODUCTS */}
      <section>
        <h2 className="text-2xl mb-4">🛒 Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map(item => (
            <Card key={item.id}>
              <img src={item.image} className="h-40 w-full object-cover" />
              <CardContent>
                <h3>{item.name}</h3>
                <p>R{item.price}</p>
                <Button onClick={() => addToCart(item)}>Add</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CART */}
      <section>
        <h2 className="text-xl">🧾 Your Order</h2>
        {cart.map(item => (
          <div key={item.id} className="flex justify-between">
            <span>{item.name}</span>
            <div>
              <Button onClick={() => updateQty(item.id, -1)}>-</Button>
              {item.qty}
              <Button onClick={() => updateQty(item.id, 1)}>+</Button>
            </div>
          </div>
        ))}
        <p>Total: R{total}</p>
      </section>

      {/* DETAILS */}
      <section>
        <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <Input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option>Collection</option>
          <option>Delivery</option>
        </select>
      </section>

      {/* CHECKOUT */}
      <section className="text-center space-y-3">
        <a href={generateWhatsAppLink()} target="_blank">
          <Button>Order via WhatsApp</Button>
        </a>

        <a href={yocoOrderLink} target="_blank">
          <Button className="bg-green-600 text-white">Pay for Order (Yoco)</Button>
        </a>
      </section>

      {/* EVENT BOOKING */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">📅 Book Speedo for Events</h2>

        <select value={packageType} onChange={e => setPackageType(e.target.value)}>
          <option>Basic – R1500</option>
          <option>Standard – R2500</option>
          <option>Premium – R4000+</option>
        </select>

        <Input placeholder="Your Name" value={eventName} onChange={e => setEventName(e.target.value)} />
        <Input placeholder="Phone Number" value={eventPhone} onChange={e => setEventPhone(e.target.value)} />
        <Input placeholder="Event Type" value={eventType} onChange={e => setEventType(e.target.value)} />
        <Input placeholder="Event Date" value={eventDate} onChange={e => setEventDate(e.target.value)} />
        <Input placeholder="Location" value={eventLocation} onChange={e => setEventLocation(e.target.value)} />

        <a href={generateEventBookingLink()} target="_blank">
          <Button className="bg-black text-white">Send Booking Request</Button>
        </a>

        <a href={yocoDepositLink} target="_blank">
          <Button className="bg-green-700 text-white">Pay Booking Deposit</Button>
        </a>

        <a href={generateConfirmationMessage()} target="_blank">
          <Button className="bg-blue-600 text-white">Send Confirmation</Button>
        </a>
      </section>

    </div>
  );
}

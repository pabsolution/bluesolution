import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Insert services
const services = [
  {
    name: "Boilers",
    slug: "boilers",
    description: "Professional boiler installation, servicing, and repair services. We work with all major brands including Worcester Bosch, Vaillant, and Baxi.",
    icon: "flame",
  },
  {
    name: "Central Heating",
    slug: "heating",
    description: "Complete central heating solutions including installation, maintenance, and emergency repairs. Ensure your home stays warm all year round.",
    icon: "wind",
  },
  {
    name: "Plumbing",
    slug: "plumbing",
    description: "Expert plumbing services for all your needs. From routine maintenance to emergency repairs, our certified plumbers are always ready.",
    icon: "droplets",
  },
  {
    name: "Gas Services",
    slug: "gas",
    description: "Gas Safe registered engineers providing installation, servicing, and repair of gas systems. Safety and reliability guaranteed.",
    icon: "wrench",
  },
  {
    name: "Electrical",
    slug: "electrical",
    description: "Fully qualified electricians offering electrical installations, repairs, and maintenance. All work completed to the highest standards.",
    icon: "zap",
  },
];

for (const service of services) {
  await connection.execute(
    "INSERT INTO services (name, slug, description, icon) VALUES (?, ?, ?, ?)",
    [service.name, service.slug, service.description, service.icon]
  );
}

console.log("✓ Services inserted");

// Insert testimonials
const testimonials = [
  {
    clientName: "Sarah Johnson",
    rating: 5,
    review: "Excellent service! The team was professional, punctual, and completed the boiler installation perfectly. Highly recommended!",
    service: "Boiler Installation",
    featured: 1,
  },
  {
    clientName: "Michael Chen",
    rating: 5,
    review: "Outstanding work on our heating system. The engineers were knowledgeable and the pricing was very competitive. Will definitely use again.",
    service: "Central Heating",
    featured: 1,
  },
  {
    clientName: "Emma Williams",
    rating: 5,
    review: "Had an emergency plumbing issue and they responded within an hour. Professional, efficient, and fair pricing. Thank you!",
    service: "Plumbing Repair",
    featured: 1,
  },
  {
    clientName: "David Thompson",
    rating: 5,
    review: "Gas Safe certified and it shows. Very thorough inspection and excellent customer service throughout. Peace of mind guaranteed.",
    service: "Gas Safety Check",
    featured: 1,
  },
  {
    clientName: "Lisa Anderson",
    rating: 5,
    review: "Fantastic electrical work. The team was tidy, professional, and completed everything on schedule. Highly satisfied with the results.",
    service: "Electrical Installation",
    featured: 1,
  },
  {
    clientName: "James Brown",
    rating: 5,
    review: "Been using Bluefire Solution for 3 years now. Consistent quality, reliable service, and always willing to help. Top-notch company!",
    service: "Maintenance",
    featured: 1,
  },
];

for (const testimonial of testimonials) {
  await connection.execute(
    "INSERT INTO testimonials (clientName, rating, review, service, featured) VALUES (?, ?, ?, ?, ?)",
    [testimonial.clientName, testimonial.rating, testimonial.review, testimonial.service, testimonial.featured]
  );
}

console.log("✓ Testimonials inserted");

await connection.end();
console.log("✓ Database seeding completed successfully!");

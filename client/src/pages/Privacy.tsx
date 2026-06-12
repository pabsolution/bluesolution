export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-sm max-w-none">
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Introduction</h2>
            <p className="text-muted-foreground mb-4">
              Bluefire Solution ("we," "us," "our," or "Company") operates the website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Information Collection and Use</h2>
            <p className="text-muted-foreground mb-4">
              We collect several different types of information for various purposes to provide and improve our Service to you.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Types of Data Collected</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Personal Data: Name, email address, phone number, postal address</li>
              <li>Usage Data: Browser type, IP address, pages visited, time spent on pages</li>
              <li>Service Data: Information about services requested, quotes provided, work completed</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Use of Data</h2>
            <p className="text-muted-foreground mb-4">
              Bluefire Solution uses the collected data for various purposes:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>To provide and maintain our Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To provide customer support</li>
              <li>To gather analysis or valuable information so that we can improve our Service</li>
              <li>To monitor the usage of our Service</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Security of Data</h2>
            <p className="text-muted-foreground mb-4">
              The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Email: info@bluefiresolution.com</li>
              <li>Phone: +44 7833 813846</li>
              <li>Address: West London, UK</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

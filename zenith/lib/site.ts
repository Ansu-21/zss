// One place for the institute's contact details and image locations.

export const site = {
  name: "Zenith Safety Solutions",
  url: "https://zss.co.in",
  phone: "+919585252099",
  phoneLabel: "+91 95852 52099",
  landline: "+914312962580",
  landlineLabel: "0431 296 2580",
  email: "info@zss.co.in",
  address: ["1st Floor, Canara Bank ATM Upstairs", "Pudukottai Main Road, Subramaniapuram", "Trichy 620020, Tamil Nadu"],
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.3324567822824!2d78.69683111534755!3d10.785829061968103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5b8bfe3963f%3A0x4474a22e296bc653!2szenith%20safety%20solutions!5e0!3m2!1sen!2sin!4v1669883311717!5m2!1sen!2sin",
};

export const whatsapp = (text = "Hi Zenith, I have a question about your courses.") =>
  `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(text)}`;

// The optional seat-booking step after enrolment. It stays hidden until both
// variables are set, so the site never asks for money by accident.
const upiId = process.env.NEXT_PUBLIC_UPI_ID?.trim();
const fee = Number(process.env.NEXT_PUBLIC_BOOKING_FEE);
export const booking = upiId && fee > 0 ? { upiId, fee } : null;

export const enrolHref = (slug?: string) => (slug ? `/enrol?course=${slug}` : "/enrol");

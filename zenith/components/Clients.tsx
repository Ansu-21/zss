import Image from "next/image";

const clients = ["Oxford Engineering College, Trichy", "Aditya Auto", "SRI Energy", "Harihar Alloys", "BEPL", "Ultra Tech Cobble Paver", "Baby Engineering", "Westside", "Ramarson", "L&T Construction, Water and Renewable Energy", "VNC Group"];

// Logos sit on white in both themes because the files have white backgrounds.
export default function Clients() {
  return (
    <section className="band bg-alt">
      <div className="wrap">
        <h2 className="h2">Our clients</h2>
        <ul className="mt-9 flex flex-wrap gap-3">
          {clients.map((name, i) => (
            <li key={name} className="grid h-28 min-w-[150px] flex-1 place-items-center rounded-xl bg-white p-2">
              <Image src={`/images/brand/c${i + 1}.jpg`} alt={name} width={140} height={90} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

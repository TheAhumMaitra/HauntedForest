import Image from "next/image";

export default function Favourite_philsopher() {
  return (
    <>
      <div className="flex flex-col gap-4 m-4">
        <h1 className="text-4xl font-extrabold text-center underline">Favourite philosophers</h1>
        <p className="italic font-bold text-xl text-center">
          Those who help me in hard situations!
        </p>
        <div className="flex sm:flex-col justify-center gap-4">
          <Image className="border-8 border-yellow-300" src="/the_theologian.png" alt="Saint Thomas Aquinas" width={900} height={200} />
          <Image className="border-8 border-emerald-400" src="/the_philosopher.png" alt="Aristotle" width={900} height={200} />
        </div>
      </div>
    </>
  );
}

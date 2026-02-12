import Image from "next/image";

export default function Header() {
  return (
    <>
      <Image
        src="/next.svg"
        alt="Next.js logo"
        width={100}
        height={20}
        priority
      />
      <h1>Welcome to this NextJS App</h1>
    </>
  );
}

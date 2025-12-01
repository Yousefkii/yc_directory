import Image from "next/image";
import pink from "../public/pink_container.png";
import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <>
    <section className="pink_container pattern">
<h1 className="heading">
      pitch your startup <br/> connect with entrepreneurs <br/>
    </h1>
    <p className="sub-heading !max-w-3xl !font-bold">
 Submit ideas, Vote on piteches, and Get Noticed in Virtual Compititions.
    </p>
    <SearchForm/>
    </section>
    
    </>
  );
}

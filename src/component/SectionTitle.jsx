import img1 from "../assets/carousel-1.jpg";

export default function Banner({bannerText}){
    return(<section 
        className="h-[200px] md:h-[250px] flex justify-center items-center text-white text-shadow-2xs"
        style={{backgroundImage:`url(${img1})`, backgroundSize:"cover",backgroundPosition:"center", backgroundRepeat:"no-repeat"}}
        >
        <h2 className="text-5xl capitalize font-bold text-shadow-2xs">{bannerText}</h2>
    </section>)
}
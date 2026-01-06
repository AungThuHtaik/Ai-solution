import Marquee from "react-fast-marquee";

function PartnerMarquee() {
  const items = [
    { id: 1, image: "/public/images/AristekSystems.jpg" },
    { id: 2, image: "/public/images/Augmedix.png" },
    { id: 3, image: "/public/images/ClimateChange.png" },
    { id: 4, image: "/public/images/DeepMind.png" },
    { id: 5, image: "/public/images/DeepSeek.png" },
    { id: 6, image: "/public/images/GoogleGemini.png" },
    { id: 7, image: "/public/images/Iunu.png" },
    { id: 8, image: "/public/images/Prepared.jpeg" },
    { id: 9, image: "/public/images/OpenAi.png" },
  ];

  return (
    <div className="my-5">
      <h2 className="text-3xl font-bold text-center mb-6" style={{ color: '#00f2e4' }}>Our Trusted Organizations</h2>
      <div className="border-t border-[#00f2e4] w-16 mx-auto mb-8"></div>
      <Marquee speed={60} gradientWidth={0} gradient={true} direction="left" pauseOnHover={false}>
        {items.map((item) => (
          <div key={item.id} className="flex justify-center mx-10 items-center mx-5 rounded-full bg-white p-2">
            <img
              src={item.image}
              alt="Partner Logo"
              className="w-[100px] h-[100px] object-contain rounded-full shadow-md"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default PartnerMarquee;

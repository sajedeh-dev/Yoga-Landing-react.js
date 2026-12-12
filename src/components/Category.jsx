import yaga1 from "../assets/yaga1.png";
import yaga2 from "../assets/yaga2.png";
import yaga3 from "../assets/yaga3.png";
import yaga4 from "../assets/yaga4.png";



function Category() {
  const cards = [
    {
      title: "Meditation",
      description: "Quiet the mind and build focus with guided sessions.",
      image: yaga1,
    },
    {
      title: "Yoga Flow",
      description: "Link breath and movement in energizing sequences.",
      image: yaga2,
    },
    {
      title: "Mindfulness",
      description: "Stay present and reduce stress in everyday life.",
      image: yaga3,
    },
    {
      title: "Breathing",
      description: "Simple breathing techniques to calm and recharge.",
      image: yaga4,
    },
  ];

  return (
    <section className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-20 mb-20 px-4 sm:px-6 lg:px-8">
      
      {cards.map((card, index) => {
        return (
          <div
            key={index}
            className=" shadow-orange-100 border-1 border-orange-200  p-4 rounded-2xl  rounded-tr-[80px]  shadow-md text-center"
          >
            <img
            
              src={card.image}
              alt={card.title}
              loading="lazy"
              className="h-60 w-full object-contain mx-auto mb-8"
            />
            <h2 className="text-xl mb-4 text-left text-orange-400  font-semibold">{card.title}</h2>
            <p className="text-sm text-left text-gray-500">{card.description}</p>
          </div>
        );
      })}
    </section>
  );
}

export default Category;

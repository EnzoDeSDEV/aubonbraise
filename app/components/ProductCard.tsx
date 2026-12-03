type ProductCardProps = {
  Name: string;
  price: number;
  image: string;
};

export default function ProductCard({ Name, price, image }: ProductCardProps) {
  return (
    <>
      <div className="ml-auto mr-auto w-[50%] text-center bg-[#DD5A2D] rounded-xl text-white text-xl">
        <img key={image} src={image} className="p-3"></img>
        <h3 key={Name}>{Name}</h3>
        <p key={price} className="pb-3">{price}</p>
      </div>
    </>
  );
}

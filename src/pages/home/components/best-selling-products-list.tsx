const BestSellingProductsList = (products: { [key: string]: string }[]) => {
  return (
    <div>
      {products.map((product) => (
        <div>
          <div>
            <img src={""} />
            <div>
              <p>{product?.name}</p>
            </div>
          </div>
          <div>
            <div>
              <p>{product?.price}</p>
            </div>
            <p>Price</p>
          </div>
          <div>
            <div>
              <p>{product?.orders}</p>
            </div>
            <p>Orders</p>
          </div>
          <div>
            <div>
              <p>{product?.stocks}</p>
            </div>
            <p>Stocks</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BestSellingProductsList;

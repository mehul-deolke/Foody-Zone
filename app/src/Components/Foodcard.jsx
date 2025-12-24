import styled from "styled-components";
import { BASE_URL } from "../App";

const FoodCard = ({ data }) => {
  return (
    <ProductCardsSection>
      <ProductCard>
        {data?.map((item) => (
          <FoodSection key={item.name}>
            <div className="food_image">
              <img src={BASE_URL + item.image} />
            </div>

            <div className="food_info">
              <div className="info">
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <Button>${item.price.toFixed(2)}</Button>
              </div>
            </div>
          </FoodSection>
        ))}
      </ProductCard>
    </ProductCardsSection>
  );
};

export default FoodCard;

const ProductCard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 340px);
  gap: 60px;
  justify-content: center;

  display: flex;
  flex-wrap: wrap;
  row-gap: 32px;
  column-gap: 20px;
`;

const FoodSection = styled.div`
  width: 380px;
  height: 200px;
  padding: 16px;
  border-radius: 20px;
 

  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.15),
    rgba(255, 255, 255, 0.05)
  );

  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  display: flex;

  

  .info {
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: space-between;
}


`;

const ProductCardsSection = styled.div`
  background-image: url("/bg.png");
  background-size: cover;
  min-height: calc(100vh - 179px);
  color: white;
  padding: 60px 100px;

  
`;

const Button = styled.div`
  background-color: red;
  border: none;
  padding: 6px 12px;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  width: 80px;
  text-align: center;
  &:hover{
    background-color: #cb0000;
  }
`;

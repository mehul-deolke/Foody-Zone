import { useEffect, useState } from "react";
import styled from "styled-components";
import FoodCard from "./Components/Foodcard";


export const BASE_URL = "http://localhost:9000";

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filtered, setFiltered] = useState(null)
  const [selectedBtn, setSelectedBtn] = useState("all");


  useEffect(() => {
    const FoodData = async () => {
      setLoading(true);

      try {
        const response = await fetch(BASE_URL);

        const json = await response.json();

        setData(json);
setFiltered(json);
        setLoading(false);
      } catch (error) {
        setError("Unable to fetch data...");
      }
    };

    FoodData();
  },[]);

 
const searchFood = (e) => {
const searchValue = e.target.value;

if (!data) return;

if(searchValue === "") {
  setFiltered(data);
  return;
}

const filter = data?.filter((food) =>
food.name.toLowerCase().includes(searchValue.toLowerCase())
);
setFiltered(filter);

};

  const filterFood = (type) =>{
if (type === "all") {
  setFiltered(data);
  setSelectedBtn("all")
  return;
}

const filter = data?.filter((food) =>
  food.type.toLowerCase().includes(type.toLowerCase())
  );
  setFiltered(filter);
  setSelectedBtn(type);

  };


  const filterBtn = [

{
  name: "all",
  type: "all",
},

{
  name: "Breakfast",
  type: "breakfast",
},

{
  name: "Lunch",
  type: "lunch",
},

{
  name: "Dinner",
  type: "dinner",
},

  ]

  if (error) return <div>{error}</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <MainContainer>
      <TopContainer>
        <TopRow>
          <div className="logo">
            <img src="/logo.svg" alt="" />
          </div>

          <div className="search">
            <input onChange={searchFood} placeholder="Search Food..." />
          </div>
        </TopRow>
        <Filter>
          <div className="filter">
            {
              filterBtn.map( (value) => (
                <button key={value.name} onClick={() => filterFood(value.type)}>{value.name}</button>
                ))}
         
          </div>
        </Filter>
      </TopContainer>

<FoodCard data={filtered}/>
    
    </MainContainer>
  );
};

export default App;



const MainContainer = styled.div`
  background-color: #323334;
  margin: 0 auto;
`;

const TopContainer = styled.div`
  padding: 40px 100px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  min-height: 140px;

  .search {
    input {
      background: transparent;
      border: 1px solid red;
      height: 40px;
      width: 280px;
      border-radius: 5px;
      color: white;
      font-size: 16px;
      padding: 10px;
    }
  }
`;

const Filter = styled.div`
  .filter {
    display: flex;
    gap: 14px;
    justify-content: center;
    align-items: center;
    align-content: center;
  }

  button {
    background-color: red;
    border: none;
    padding: 6px 12px;
    color: white;
    border-radius: 5px;
    cursor: pointer;
    &:hover{
    background-color: #cb0000;
  }
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  align-items: center;
  justify-content: space-between;
`;

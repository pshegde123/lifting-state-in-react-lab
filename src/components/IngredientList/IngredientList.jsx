// src/components/IngredientList/IngredientList.jsx
import Ingredient from "../Ingredient/Ingredient";

const IngredientList = (props) => {
    //console.log("props=", props);    
    const availableIngredients = props.availableIngredients;
    return (
        <ul>
            {availableIngredients.map((item, index) => (
                <li key={index} style={{ backgroundColor: item.color, width: '250px' }}>{item.name} <button onClick={() => props.addToBurger(item.name, item.color)}>+</button></li>
            ))}
        </ul>)
};

export default IngredientList;

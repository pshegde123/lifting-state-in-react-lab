// src/components/BurgerStack/BurgerStack.jsx
import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = (props) => {
    //console.log("props = ", props);
    const burgerStack = props.burgerStack;
    
    return (
        <ul>
            {burgerStack.map((burgetItem, itemIndex) => (
                <li key={itemIndex} style={{ backgroundColor: burgetItem.color, width: '250px' }}>{burgetItem.name} <button onClick={() => props.removeFromBurger(burgetItem.name)}>-</button></li>
            ))}
        </ul>
    )
};

export default BurgerStack;

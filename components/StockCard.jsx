const StockCard = ({price,change}) =>{
    return (
        <div>
            <h2>Price:{price}</h2>
            <p>Change{change}</p>
        </div>
    )
}

export default StockCard;
import {Line} from "react-chartjs-2";

const ChartComponent = ({data})=>{
    const chartData = {
        labels:data.map(d => d.date),
        datasets:[
            {
                label:"price",
                data:data.map(d=> d.price)
            }
        ]
 
    }
    return <Line data ={chartData} />
}

export default ChartComponent;
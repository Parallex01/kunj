// All prices, availability and sizes are SAMPLE values. Edit freely.
const r=(id,name,floor,type,rent,available,size)=>({id,name,floor,type,rent,available,size});
export const rooms=[
r("single-01","Single Room 01","Ground","Single",8000,true,"10 × 11 ft"),
r("single-02","Single Room 02","Ground","Single",8000,false,"10 × 11 ft"),
r("double-01","Double Room 01","Ground","Double",6000,true,"12 × 14 ft"),
r("double-02","Double Room 02","Ground","Double",6000,true,"12 × 14 ft"),
r("single-03","Single Room 03","First","Single",8500,true,"10 × 11 ft"),
r("single-04","Single Room 04","First","Single",8500,true,"10 × 11 ft"),
r("double-03","Double Room 03","First","Double",6500,false,"12 × 14 ft")];
export const price={food:{Vegetarian:3500,"Non-vegetarian":4200},kitchen:500,laundry:600};
export const rs=n=>"₹"+n.toLocaleString("en-IN");
export const facilities=["Comfortable bed","Mattress","Table","Chair","Wardrobe / storage","Mirror","Attached bathroom and washroom","Geyser","Separate private balcony","Charging sockets near bed","Proper lighting","Good ventilation"];
export const menu={Breakfast:["Poha with peanuts","Aloo paratha with curd","Idli and sambar"],Lunch:["Dal, rice, roti, seasonal sabzi","Rajma chawal","Chicken curry (non-veg option)"],"Evening snacks":["Masala chai and pakora","Vegetable upma","Sprout chaat"],Dinner:["Paneer matar with roti","Kadhi chawal","Egg curry (non-veg option)"]};
export const notices=[["Important","02 Jan","Geyser check","Sample: geysers will be inspected floor by floor."],["Food","05 Jan","New weekly menu","Sample: the updated mess menu is now available."],["Maintenance","09 Jan","Water supply","Sample: brief interruption planned for tank cleaning."],["Reminder","12 Jan","Appliances","Kettle, straightener and dryer are allowed. Blowers are not."],["Property","15 Jan","Kitchen use","Kitchen access carries a separate fee."],["General","18 Jan","Common areas","Sample: please keep shared spaces tidy."]];

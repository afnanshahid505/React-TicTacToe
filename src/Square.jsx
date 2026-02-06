function Square({value,onClick}){
    return(
        <button onClick={onClick}
        style={{
            color:"#f5eeee",

        backgroundColor:"#000000",
        width: "60px",
        height: "60px",
        fontSize: "24px",
        margin: "5px",
        cursor: "pointer"
      }}
        >{value}</button>
    )
}
export default Square;
import Square from './Square'
function Board({squares,onsquareClick}){
    return(
        <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 60px)",
        gap: "10px"
      }}>
              {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onsquareClick(index)}
        />
      ))}
        </div>

    )
}
export default Board;
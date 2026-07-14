function kwtoph(kw){
  return kw*1.36
}
function App(){
  const x=221
  return(
    <>
      <h1 className="Car">My car</h1>
       <p>It has {x>219?kwtoph(x):kwtoph(218)} horsepower</p>
    </>
  )
}
export default App;

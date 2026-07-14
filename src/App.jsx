function kwtoph(kw){
  return kw*1.36
}
function App(){
  const x=226
  return(
    <>
      <h1 className="Car">My car</h1>
       <p>It has {x>214?kwtoph(x):kwtoph(220)} horepower</p>
    </>
  )
}
export default App;

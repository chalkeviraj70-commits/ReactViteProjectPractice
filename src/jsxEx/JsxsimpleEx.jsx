import './JsxsimpleEx.css'


const JsxsimpleEX = () => {
  let fname = "viraj";


  return (
    <>
      <h1 className='head'>Hello React</h1>
      <h1>Hello {fname}</h1>
      <h4>{4 + 5}</h4>
    </>
  );
};

export default JsxsimpleEX;
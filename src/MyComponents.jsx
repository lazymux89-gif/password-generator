import { useEffect, useState } from "react";

function MyComponents() {
  const [rangevalue, setRangevalue] = useState(32);

  const [uppercase, setUppercase] = useState(false);
  const [lowercase, setlowercase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [sysmbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [showpassword,setShowpassword]=useState(false)

  const small_letter = "qwertyuiopasdfghjklzxcvbnm";
  const big_letter = "QWERTYUIOPASDFGHJKLZXCVBNM";
  const numero = "1234567890";
  const simbulo = "!@#$%^&*";

  function handleGeneratePassword(){

    let allChars = "";
    let newpassword ="";

  
   

    if(uppercase){
      allChars += big_letter;
    }
     if(lowercase){
     allChars += small_letter;
    }
     if(numbers){
     allChars += numero;
    }
     if(sysmbols){
      allChars += simbulo;
    }
     if(allChars.length === 0){
      alert('please choose options');
      return
    }
        // random password
     for(let i=0; i<rangevalue; i++){
      const randomChars = Math.floor(Math.random()* allChars.length);
      newpassword += allChars[randomChars];
    }
    setPassword(newpassword);

  }
  function handleCopy(){
    navigator.clipboard.writeText(password);
    alert(`copied! ${password}`)
  }

  function getpasswordStrength(password){
    let score = 0;
    if(password.length > 8){
      score++;
    }
    if(password.length >= 12){
      score++;
    }if(/[a-z]/.test(password)){
      score++;
    }
    if(/[A-Z]/.test(password)){
      score++;
    }
    if(/[0-9]/.test(password)){
      score++;
    }if(/[^A-Za-z0-9]/.test(password)){
      score++;
    }

    if(score<= 2) return "weak";
     else if(score<=4)  return "Medium";
    else{return "Strong"; }
  }
  function handleRange(e){
    setRangevalue(e.target.value)
  }

  function handleUppercase(){
    setUppercase(!uppercase)

  }
  function handleLowercase(){
    setlowercase(!lowercase)
  }
  function handleNumbers(){
    setNumbers(!numbers)
  }
  function handleSymbols(){
    setSymbols(!sysmbols)
  }
  
  return (
    <>
      <div className="bg-slate-900/90 flex flex-col gap-3 justify-center items-center min-h-screen">
        <div className="text-white/50 font-semibold ">Password Generator</div>
        <div className="bg-slate-700 h-10 w-80 rounded-lg text-white/50  text-sm  p-3">
          <div className={`flex justify-between items-center `}>
           <input
                type={showpassword ? "text" : "password"}
                value={password}
                readOnly
                className={` w-full  ${password.length > 25 ? 'text-[12px]' : ''}` }
              />
           <div className="flex gap-2">
            
             <i className={showpassword ? "fi fi-rr-eye-crossed" : "fi fi-rr-eye"} onClick={()=> setShowpassword(!showpassword)}>

             </i>
            <i className="fi fi-rs-copy" onClick={handleCopy}></i>
           </div>
          </div>
        </div>
        <div className="bg-slate-700 h-60 w-80 rounded-lg">
          <div className="text-white/50 flex justify-between p-3 text-sm flex-col ">
            <div className="flex justify-between">
              <span>Characters</span>
              <span>{rangevalue}</span>
            </div>
            <input
              type="range"
              min="1"
              max="32"
              className="appearance-none bg-red-400/40 h-2   mt-1 rounded-full
                     "
              onChange={handleRange}
              value={rangevalue}
            />
            <div className="flex flex-col mt-4 gap-2">
              <div className="flex gap-2">
                <input type="checkbox" checked={uppercase} onChange={handleUppercase} 
                  name=""
                  id=""
                />
                <label htmlFor="">UpperCase</label>
              </div>
              <div className="flex gap-2">
                <input type="checkbox" checked={lowercase}  onChange={handleLowercase}  name="" id=""
                />
                <label htmlFor="">Lowercase</label>
              </div>
              <div className="flex gap-2">
                <input  type="checkbox"  checked={numbers} onChange={handleNumbers}
                  name=""
                  id=""
                />
                <label htmlFor="">Numbers</label>
              </div>

              <div className="flex gap-2">
                <input type="checkbox" checked={sysmbols} onChange={handleSymbols}
                  name=""
                  id=""
                />
                <label htmlFor="">Symbols</label>
              </div>
            </div>
            <div className="">
              <h1>strength: {getpasswordStrength(password)}</h1>
            </div>
            <div className="">
              <button
                className="bg-red-400 w-full p-1 text-white font-semibold mt-2"
                onClick={handleGeneratePassword}
              >
                Generate
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default MyComponents;

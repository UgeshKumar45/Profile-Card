import "./css/App.css" ;
export const Header = () => {
    let customCSS = "code";
    const isLoggedIn = false;
    const greeting = isLoggedIn ? <p>welcomeback!</p> :<p>please login..</p>
    const items = ["item1","item2","item3"]
  return (
    <>
    <div>
        <h1 className="bannerText">UGESHKUMAR</h1>
        <p className="slogan">learn more be smart</p>

        {/* javaScript expersion in jsx */}
        <p className={customCSS}>25+78={25+78}</p>

        {/* jsx with condiytional rendering */}
        {greeting}

        {/* jsx with Lists */}
        <ul>
            {items.map((item,index)=>(<li key={index}>{item}</li>))}
        </ul>

    </div>
    </>
  ) 
}

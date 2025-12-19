import PropTypes from "prop-types"
const UserData =[
  { 
    name: "JANANI U", 
    city: "Palani", 
    description : "Java Developer", 
    skills : ["UI/UX","HTML","CSS","REACT","NODE","MANGODP","JAVA SCRIPT"],
    online:false, 
    profile:"images/image2.jpg"
},
{ 
    name: "SWATHI U", 
    city: "Dindigul", 
    description : "Node Developer", 
    skills : ["UI/UX","HTML","CSS","REACT","NODE","MANGODP","JAVA SCRIPT"],
    online:true, 
    profile:"images/image3.jpg"
},
{ 
    name: "UGESHKUMAR K", 
    city: "KolinjiPatti", 
    description : "Mern Developer", 
    skills : ["UI/UX","HTML","CSS","REACT","NODE","MANGODP","JAVA SCRIPT"],
    online:false, 
    profile:"images/image1.jpg"
},
    
]

function User(props){
    return <div className="Card-container">
        <span className={props.online ? "pro online" : "pro offline"}>{props.online ? "ONLINE": "OFFLINE"}</span>
        <img src={props.profile} className="img" alt="User" />
        <h3>{props.name}</h3>
        <h3>{props.city}</h3>
        <p>{props.description}</p>
        <div className="buttons">
            <button className="primary">Message</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="skills">
            <h6>skills</h6>
            <ul>
               {props.skills.map((skill,index)=>(
                <li key={index}>{skill}</li>
               ))}
            </ul>
        </div>
    </div>
}

export const UserCard = () => {
  return <>
  {
    UserData.map((user,index)=>(
        <User key={index} 
        name={user.name}
        city={user.city}
        description={user.description}
        skills={user.skills}
        online={user.online}
        profile={user.profile}
        />
    ))
  }
  </>
        
  
}
{
    // <User name= "JANANI U" city= "Palani" description = "Java Developer" skills = {["UI/UX","HTML","CSS","REACT","NODE","MANGODP","JAVA SCRIPT"]} online={false} profile="images/image2.jpg" />
    
}

user.PropTypes = {
    name:PropTypes.string.isRequired,
    city:PropTypes.string.isRequired,
    description:PropTypes.string.isRequired,
    skills:PropTypes.arrayOf(PropTypes.string).isRequired,
    online:PropTypes.bool.isRequired,
    profile:PropTypes.string.isRequired
}
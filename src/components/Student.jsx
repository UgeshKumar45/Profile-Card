import PropTypes from "prop-types";
import "./css/App.css" ;
export const Student = (props) => {
  return (
    <div className="student">
        <table>
        <tbody>
        <tr>
            <th>Name</th>
            <td>{props.Name}</td>
        </tr>
        <tr>
            <th>Age</th>
            <td>{props.Age}</td>
        </tr>
        <tr>
            <th>isMarried</th>
            <td>{props.isMarried ? "yes": "No"}</td>
        </tr>
        </tbody>
        </table>
    </div>
  )
}

Student.propTypes={
    Name: PropTypes.string,
    Age: PropTypes.number,
    isMarried: PropTypes.bool
};

Student.defaultProps = {
    Name: "No Name",
    Age: 0,
}



import PropTypes from "prop-types"

export const OneSample = (props) => {
    const {color} =props;
  return (
    <div style={{backgroundColor:color}}>
        <p>this is a background color of {color}</p>
    </div>
  )
}

OneSample.propTypes ={
    color:PropTypes.oneOf(["red","green","blue"]).isRequired
}

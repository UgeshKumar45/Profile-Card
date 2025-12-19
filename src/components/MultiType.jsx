import PropTypes from "prop-types"

export const MultiType = (props) => {
  return (
    <div>
        <p>the value of {props.value}</p>
    </div>
  )
}

MultiType.propTypes ={
    value: PropTypes.oneOfType([PropTypes.string,PropTypes.number,PropTypes.bool]).isRequired
}

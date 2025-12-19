import PropTypes from "prop-types"

export const ArraySample = (props) => {
    const{items}=props;
  return (
    <div>
        <h2>List Items</h2>
        <ul>
            {items.map((items) => (
                <li key={items.id} >{items.name}</li>
            ))}
        </ul>
    </div>
  )
}
ArraySample.propTypes ={
    items: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired
        })
    ).isRequired
}


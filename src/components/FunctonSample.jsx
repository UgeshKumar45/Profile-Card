import PropTypes from "prop-types";

export const FunctonSample = (props) => {
    const {hanleClick} = props;
  return (
    <div>
        <p>this is function components</p>
        <button onClick={hanleClick}>Click me!</button>
    </div>
  );
};

FunctonSample.PropTypes={
    hanleClick:PropTypes.func.isRequired
};

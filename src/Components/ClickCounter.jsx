import React, { Component } from "react";

class ClickCounter extends Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={styles.container}>
        <h2>Click Counter</h2>
        <p>Count: {this.state.count}</p>
        <button style={styles.button} onClick={this.handleClick}>
          Click Me
        </button>
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "20px",
    padding: "20px",
    border: "2px solid #000",
    width: "250px",
    borderRadius: "10px",
    margin: "20px auto",
  },
  button: {
    padding: "10px 15px",
    fontSize: "16px",
    cursor: "pointer",
  }
};

export default ClickCounter;

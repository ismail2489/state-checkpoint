import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "afkir ismail",
        bio: "A passionate software developer who loves building interactive web apps.",
        imgSrc: "/public/kkk.png",
        profession: "Full Stack Developer",
      },
      shows: false,
      mountedTime: 0, // Track seconds since component mounted
    };
    this.intervalId = null;
  }

  componentDidMount() {
    // Start interval when component mounts
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear interval when component unmounts
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={this.toggleShow} style={{ padding: "10px 20px", marginBottom: "20px" }}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <h3>Component mounted since: {mountedTime} seconds</h3>
      </div>
    );
  }
}

export default App;

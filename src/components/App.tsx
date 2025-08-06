import React from "react";

const App: React.FC = () => {
  const svgStyle = {
    fill: "rgba(0, 0, 0, 1)",
  };

  return (
    <>
      <div>Hello World!</div>
      <div>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <use style={svgStyle} href="/secure-m-default.svg#default"></use>
        </svg>
      </div>
    </>
  );
};

export default App;

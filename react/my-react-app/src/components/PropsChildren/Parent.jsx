import React from "react";
import Child from "./Child";

export default function Parent() {
  return (
    <div>
      <Child>
        <div>
          <h1>까몽</h1>
        </div>
      </Child>
      <Child>
        <div>
          <p>까미</p>
        </div>
      </Child>
      <Child>
        <div>
          <p>까순</p>
          <h2>까까까</h2>
          <p>애뽀까까까</p>
          <h3>까까까뽀애</h3>
        </div>
      </Child>
    </div>
  );
}

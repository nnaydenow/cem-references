import { default as Test1 } from "./a.js"; // Not A because it will conflict with other class name. For a reason it should be C.

// This is class in separate package which provides enhancement of the base class with some features.
class Test extends Test1 {

}

export default Test;
